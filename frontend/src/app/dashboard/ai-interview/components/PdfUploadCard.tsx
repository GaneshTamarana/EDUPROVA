import React from 'react';
import { FileUp, FileText, X } from 'lucide-react';

interface PdfUploadCardProps {
    resumeFile: File | null;
    handleFileUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
    fileInputRef: React.RefObject<HTMLInputElement>;
    clearFile?: () => void;
}

export const PdfUploadCard: React.FC<PdfUploadCardProps> = ({
    resumeFile,
    handleFileUpload,
    fileInputRef,
    clearFile
}) => {
    return (
        <div className="w-full">
            <h3 className="text-sm font-semibold text-slate-700 mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-600" />
                Resume / CV <span className="text-slate-400 font-normal text-xs">(PDF Only, Max 5MB)</span>
            </h3>

            <div
                onClick={() => !resumeFile && fileInputRef.current?.click()}
                className={`
                    relative w-full rounded-2xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center p-6 text-center group
                    ${resumeFile
                        ? 'border-emerald-500/30 bg-emerald-50/10 cursor-default'
                        : 'border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 cursor-pointer h-40'
                    }
                `}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept=".pdf"
                    onChange={handleFileUpload}
                />

                {resumeFile ? (
                    <div className="flex items-center gap-3 w-full bg-white border border-emerald-100 p-3 rounded-xl shadow-sm animate-in fade-in zoom-in-95">
                        <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                            <FileText className="w-5 h-5" />
                        </div>
                        <div className="flex-1 text-left min-w-0">
                            <p className="font-semibold text-slate-700 text-sm truncate">{resumeFile.name}</p>
                            <p className="text-xs text-emerald-600">Ready to upload</p>
                        </div>
                        {clearFile && (
                            <button onClick={(e) => { e.stopPropagation(); clearFile(); }} className="text-slate-400 hover:text-red-500 p-1">
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>
                ) : (
                    <>
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <FileUp className="w-6 h-6" />
                        </div>
                        <p className="text-sm font-semibold text-slate-700">Click or drag PDF here</p>
                        <p className="text-xs text-slate-400 mt-1">Supported: .pdf</p>
                    </>
                )}
            </div>
        </div>
    );
};
