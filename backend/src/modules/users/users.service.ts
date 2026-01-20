import { Injectable, NotFoundException, BadRequestException, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User, UserDocument } from '../../database/schemas/user.schema.js';
import { CloudinaryService } from '../../infrastructure/storage/cloudinary.service.js';
import { blindIndex } from '../../shared/utils/encryption.util.js';

@Injectable()
export class UsersService {
    constructor(
        @InjectModel(User.name) private userModel: Model<UserDocument>,
        private cloudinaryService: CloudinaryService,
        @Inject('MAIL_TRANSPORTER') private mailTransporter: any
    ) { }

    async findById(id: string): Promise<UserDocument> {
        const user = await this.userModel.findById(id);
        if (!user) {
            throw new NotFoundException('User not found');
        }
        return user;
    }

    async findByEmail(email: string): Promise<UserDocument | null> {
        const emailHash = blindIndex(email);
        return this.userModel.findOne({ emailHash });
    }

    async updateProfile(id: string, updateData: Partial<User>, fileBuffer?: Buffer | null): Promise<UserDocument> {
        console.log('UsersService: updateProfile called', {
            userId: id,
            fields: Object.keys(updateData),
            hasFile: !!fileBuffer,
            fileSize: fileBuffer?.length
        });

        const user = await this.userModel.findById(id);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        // Handle text fields
        if (updateData.firstName) user.firstName = updateData.firstName;
        if (updateData.lastName) user.lastName = updateData.lastName;
        if (updateData.dob) user.dob = updateData.dob;
        if (updateData.gender) user.gender = updateData.gender;
        if (updateData.address) user.address = updateData.address;
        if (updateData.bio) user.bio = updateData.bio;
        if (updateData.professionalTitle) user.professionalTitle = updateData.professionalTitle;
        if (updateData.professionalPhilosophy) user.professionalPhilosophy = updateData.professionalPhilosophy;
        if (updateData.skills) user.skills = updateData.skills;
        if (updateData.teachingLevels) user.teachingLevels = updateData.teachingLevels;
        if (updateData.teachingStyle) user.teachingStyle = updateData.teachingStyle;
        if (updateData.mentorshipTypes) user.mentorshipTypes = updateData.mentorshipTypes;
        if (updateData.sessionDuration) user.sessionDuration = updateData.sessionDuration;
        if (updateData.sessionPrice) user.sessionPrice = updateData.sessionPrice;
        if (updateData.maxStudentsPerSlot) user.maxStudentsPerSlot = updateData.maxStudentsPerSlot;
        if (updateData.isMentorshipActive !== undefined) user.isMentorshipActive = updateData.isMentorshipActive;

        // Availability
        if (updateData.timeZone) user.timeZone = updateData.timeZone;
        if (updateData.availableDays) user.availableDays = updateData.availableDays;
        if (updateData.acceptWeekendSessions !== undefined) user.acceptWeekendSessions = updateData.acceptWeekendSessions;
        if (updateData.preferredSlots) user.preferredSlots = updateData.preferredSlots;

        // Professional Background
        if (updateData.currentDesignation) user.currentDesignation = updateData.currentDesignation;
        if (updateData.yearsOfExperience) user.yearsOfExperience = updateData.yearsOfExperience;
        if (updateData.companiesWorkedAt) user.companiesWorkedAt = updateData.companiesWorkedAt;
        if (updateData.certifications) user.certifications = updateData.certifications;
        if (updateData.activeSessions) user.activeSessions = updateData.activeSessions;

        // Allow updating phone number
        if (updateData.phoneNumber) {
            console.log('UsersService: Updating phone number');
            user.phoneNumber = updateData.phoneNumber;
        }

        // Handle avatar upload
        if (fileBuffer) {
            // Check if Cloudinary is configured
            const hasCloudinaryConfig = process.env.CLOUDINARY_CLOUD_NAME &&
                process.env.CLOUDINARY_API_KEY &&
                process.env.CLOUDINARY_API_SECRET;

            if (!hasCloudinaryConfig) {
                console.warn('UsersService: Cloudinary not configured - skipping image upload');
                console.warn('UsersService: Please set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET in your .env file');
                // Skip upload but don't fail the entire request
            } else {
                try {
                    console.log('UsersService: Starting Cloudinary upload with 30s timeout...');

                    // Create a timeout promise
                    const timeoutPromise = new Promise((_, reject) =>
                        setTimeout(() => reject(new Error('Upload timeout - taking too long')), 30000)
                    );

                    // Race between upload and timeout
                    const uploadResult = await Promise.race([
                        this.cloudinaryService.uploadImage(fileBuffer, 'avatars'),
                        timeoutPromise
                    ]) as any;

                    console.log('UsersService: Cloudinary upload successful', { url: uploadResult.secure_url });
                    user.avatar = uploadResult.secure_url;
                } catch (error: any) {
                    console.error('UsersService: Cloudinary upload failed', {
                        message: error.message,
                        name: error.name,
                        code: error.code
                    });
                    throw new BadRequestException('Failed to upload profile image: ' + error.message);
                }
            }
        } else if ((updateData as any).avatar === "") {
            // Handle specifically sent avatar removal signal
            console.log('UsersService: Removing avatar');
            user.avatar = "";
        }

        // Using .save() to ensure encryption middleware triggers
        console.log('UsersService: Saving user to database...');
        await user.save();
        console.log('UsersService: Profile updated successfully');

        return user;
    }

    async getTeamMembers() {
        const teamMembers = await this.userModel.find({
            role: { $in: ['SUPER_ADMIN', 'ADMIN', 'TEACHER', 'MONITOR'] }
        }).select('firstName lastName email role avatar createdAt').sort({ createdAt: -1 });

        return teamMembers.map(member => ({
            id: member._id,
            name: `${member.firstName} ${member.lastName}`,
            email: member.email,
            role: member.role,
            avatar: member.avatar,
            status: 'active',
            joinedAt: (member as any).createdAt,
        }));
    }

    async getStudents() {
        const students = await this.userModel.find({ role: 'STUDENT' })
            .select('firstName lastName email avatar createdAt address')
            .sort({ createdAt: -1 });

        return students.map(student => ({
            id: student._id,
            name: `${student.firstName} ${student.lastName}`,
            email: student.email,
            avatar: student.avatar || '',
            location: student.address || 'Unknown',
            status: 'Active', // Default to Active
            joinedDate: (student as any).createdAt.toISOString().split('T')[0],
            // Random demo data since we don't have courses module yet
            enrolledCourses: Math.floor(Math.random() * 5) + 1,
            progress: Math.floor(Math.random() * 100)
        }));
    }

    async getActiveStudentsCount() {
        // 1. Get current count
        const currentCount = await this.userModel.countDocuments({ role: 'STUDENT' });

        // 2. Get count from 30 days ago
        const thirtyDaysAgo = new Date();
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

        const pastCount = await this.userModel.countDocuments({
            role: 'STUDENT',
            createdAt: { $lt: thirtyDaysAgo }
        });

        // 3. Calculate growth
        let growthPercentage = 0;
        let trendDirection: 'up' | 'down' | 'neutral' = 'neutral';

        if (pastCount > 0) {
            growthPercentage = ((currentCount - pastCount) / pastCount) * 100;
        } else if (currentCount > 0) {
            growthPercentage = 100; // 0 to something is 100% growth (conceptually)
        }

        if (growthPercentage > 0) {
            trendDirection = 'up';
        } else if (growthPercentage < 0) {
            trendDirection = 'down';
        }

        return {
            count: currentCount,
            growthPercentage: parseFloat(growthPercentage.toFixed(1)),
            trendDirection
        };
    }

    async removeTeamMember(id: string, currentUserId: string) {
        if (id === currentUserId) {
            throw new BadRequestException('You cannot remove your own account from the team');
        }

        const user = await this.userModel.findById(id);
        if (!user) {
            throw new NotFoundException('User not found');
        }

        if (user.role === 'SUPER_ADMIN') {
            throw new BadRequestException('Cannot remove a Super Admin');
        }

        // Get email before deletion for the notice
        const userEmail = user.email;
        const userName = `${user.firstName} ${user.lastName}`;

        // Send email before deletion
        try {
            await this.mailTransporter.sendMail({
                to: userEmail,
                subject: 'Account Removal Notice - Eduprova',
                html: `
                    <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; color: #333; line-height: 1.6;">
                        <div style="background: linear-gradient(to right, #0066FF, #E056FD); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
                            <h1 style="color: white; margin: 0; font-size: 24px;">Eduprova Team Access</h1>
                        </div>
                        <div style="padding: 30px; background: #fff; border: 1px solid #eee; border-radius: 0 0 12px 12px;">
                            <p style="font-size: 16px;">Hello <strong>${userName}</strong>,</p>
                            <p>This is an official notice that your account for <strong>${userEmail}</strong> has been removed from the Eduprova team by an administrator.</p>
                            <div style="background: #FFF2F2; border-left: 4px solid #FF4D4F; padding: 15px; margin: 20px 0;">
                                <p style="color: #666; font-size: 14px; margin: 0;">
                                    <strong>Immediate Action Taken:</strong> Your account data has been permanently removed from our database, and your access to the dashboard has been revoked.
                                </p>
                            </div>
                            <p>If you believe this action was taken in error or if you have any questions, please contact your team administrator immediately.</p>
                            <p style="margin-top: 30px; font-size: 14px; color: #888;">Best regards,<br>The Eduprova System Team</p>
                        </div>
                        <div style="text-align: center; margin-top: 20px; color: #999; font-size: 12px;">
                            <p>&copy; 2026 Eduprova. All rights reserved.</p>
                        </div>
                    </div>
                `
            });
            console.log(`Removal notice email sent to: ${userEmail}`);
        } catch (error) {
            console.error('Error sending removal notice email:', error);
            // Proceed with deletion even if email fails to ensure data integrity
        }

        await this.userModel.findByIdAndDelete(id);
        return { message: 'Team member removed and account permanently deleted' };
    }
}
