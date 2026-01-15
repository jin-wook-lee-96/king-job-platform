import { X, Building2, MapPin, ExternalLink, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Job } from '../types';

interface JobDetailModalProps {
    job: Job | null;
    onClose: () => void;
}

const JobDetailModal = ({ job, onClose }: JobDetailModalProps) => {
    if (!job) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[100] flex items-center justify-center sm:p-6 text-left">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                    className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm cursor-pointer"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 20 }}
                    className="relative w-full max-w-5xl h-full sm:h-[85vh] bg-white sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col pointer-events-auto ring-1 ring-slate-900/5"
                >
                    {/* Header Bar */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white/80 backdrop-blur-md sticky top-0 z-10">
                        <h2 className="text-lg font-bold text-slate-800 truncate pr-8">
                            {job.title}
                        </h2>
                        <div className="flex items-center gap-2">
                            <button className="p-2 text-slate-400 hover:text-primary-600 rounded-full hover:bg-primary-50 transition-colors">
                                <Share2 className="w-5 h-5" />
                            </button>
                            <button
                                onClick={onClose}
                                className="p-2 text-slate-400 hover:text-red-500 rounded-full hover:bg-red-50 transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                    </div>

                    <div className="flex-1 overflow-hidden flex flex-col sm:flex-row bg-white">
                        {/* Left Content (Scrollable) */}
                        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
                            <div className="max-w-3xl">
                                <div className="mb-10">
                                    <span className="inline-block px-3 py-1 rounded-lg bg-accent-50 text-accent-700 text-xs font-bold mb-4 border border-accent-100">
                                        {job.jobType}
                                    </span>
                                    <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6 leading-tight tracking-tight">
                                        {job.title}
                                    </h1>
                                    <div className="flex items-center text-slate-500 font-medium text-sm">
                                        <Building2 className="w-4 h-4 mr-2 text-primary-500" />
                                        {job.facilityName}
                                        <span className="mx-3 text-slate-300">|</span>
                                        <MapPin className="w-4 h-4 mr-2 text-primary-500" />
                                        {job.region}
                                    </div>
                                </div>

                                <div className="border-t border-slate-100 pt-10 pb-12">
                                    <h3 className="text-xl font-bold text-slate-900 mb-6">상세 모집 내용</h3>
                                    <div className="prose prose-slate max-w-none text-slate-600 whitespace-pre-wrap leading-loose">
                                        {job.bodyContent}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Sidebar (Sticky/Fixed) */}
                        <div className="w-full sm:w-[340px] bg-slate-50 border-l border-slate-100 p-6 flex flex-col gap-6 overflow-y-auto">
                            <div className="bg-white rounded-2xl border border-slate-200/60 p-6 shadow-sm">
                                <h3 className="flex items-center text-[16px] font-bold text-slate-900 mb-5">
                                    <Building2 className="w-5 h-5 mr-2 text-accent-500" />
                                    기관 정보
                                </h3>

                                <ul className="space-y-5 text-[14px]">
                                    <li className="flex flex-col gap-1.5">
                                        <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">시설명</span>
                                        <span className="text-slate-900 font-medium">{job.detailFacilityName || job.facilityName}</span>
                                    </li>
                                    <li className="flex flex-col gap-1.5">
                                        <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">주소</span>
                                        <span className="text-slate-900 leading-snug">{job.detailAddress || '-'}</span>
                                    </li>
                                    <li className="flex flex-col gap-1.5">
                                        <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">연락처</span>
                                        <span className="text-slate-900 font-medium font-mono">{job.detailPhone || '-'}</span>
                                    </li>
                                    <li className="flex flex-col gap-1.5">
                                        <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">이메일</span>
                                        <span className="text-slate-900 break-all">{job.email || '-'}</span>
                                    </li>
                                </ul>
                            </div>

                            <div className="mt-auto sm:mt-0">
                                {job.link ? (
                                    <a
                                        href={job.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 text-white font-bold text-[16px] shadow-lg shadow-primary-500/30 transition-all transform active:scale-[0.98]"
                                    >
                                        지원하러 가기 <ExternalLink className="w-5 h-5" />
                                    </a>
                                ) : (
                                    <button disabled className="w-full py-4 rounded-xl bg-slate-200 text-slate-400 font-bold cursor-not-allowed">
                                        지원 링크 없음
                                    </button>
                                )}
                                <p className="text-center text-xs text-slate-400 mt-4 leading-relaxed">
                                    본 공고는 <span className="font-semibold text-slate-500">육아종합지원센터</span>에서 제공한 정보입니다.
                                </p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default JobDetailModal;
