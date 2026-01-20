import { Controller, Get, Patch, Body, UseGuards, Req, Delete, Param } from '@nestjs/common';
import { UsersService } from './users.service.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';

@Controller('users')
@UseGuards(JwtAuthGuard)
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Get('profile')
    async getProfile(@Req() req) {
        const user = await this.usersService.findById(req.user.userId);
        return user.toObject({ getters: true });
    }

    @Patch('profile')
    async updateProfile(@Req() req) {
        try {
            console.log('UsersController: updateProfile call received');
            const parts = req.parts();
            const updateData: any = {};
            let fileBuffer: Buffer | null = null;

            for await (const part of parts) {
                if (part.file) {
                    console.log('UsersController: Found file part', {
                        filename: part.filename,
                        mimetype: part.mimetype,
                        encoding: part.encoding
                    });

                    // IMPORTANT: Consume the stream immediately!
                    console.log('UsersController: Reading file stream...');
                    const chunks: Buffer[] = [];
                    for await (const chunk of part.file) {
                        chunks.push(chunk);
                    }
                    fileBuffer = Buffer.concat(chunks);
                    console.log('UsersController: File buffer created, size:', fileBuffer.length);
                } else {
                    console.log(`UsersController: Found field ${part.fieldname} = ${part.value}`);
                    let value = part.value;
                    // Attempt to parse JSON for specific fields
                    if (['skills', 'teachingLevels', 'mentorshipTypes', 'availableDays', 'preferredSlots', 'certifications', 'activeSessions'].includes(part.fieldname)) {
                        try {
                            value = JSON.parse(value);
                        } catch (e) {
                            console.warn(`Failed to parse JSON for ${part.fieldname}:`, e);
                        }
                    } else if (['isMentorshipActive', 'acceptWeekendSessions'].includes(part.fieldname)) {
                        value = value === 'true';
                    } else if (['sessionPrice', 'maxStudentsPerSlot'].includes(part.fieldname)) {
                        value = Number(value);
                    }
                    updateData[part.fieldname] = value;
                }
            }

            console.log('UsersController: All parts processed. Calling UsersService...');
            const result = await this.usersService.updateProfile(req.user.userId, updateData, fileBuffer);
            console.log('UsersController: Update complete');
            return result;
        } catch (error) {
            console.error('UsersController: Error in updateProfile:', error);
            throw error;
        }
    }

    @Get('list')
    async getStudents() {
        return this.usersService.getStudents();
    }

    @Get('stats/active-students')
    async getActiveStudentsCount() {
        return this.usersService.getActiveStudentsCount();
    }

    @Get('team-members')
    async getTeamMembers() {
        return this.usersService.getTeamMembers();
    }

    @Delete('team-member/:id')
    @UseGuards(RolesGuard)
    @Roles('ADMIN', 'SUPER_ADMIN')
    async removeTeamMember(@Param('id') id: string, @Req() req) {
        return this.usersService.removeTeamMember(id, req.user.userId);
    }
}
