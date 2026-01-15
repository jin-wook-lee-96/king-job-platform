import { MapPin, Building2, Eye, Bookmark } from 'lucide-react';
import type { Job } from '../types';

interface JobCardProps {
    job: Job;
    onClick: (job: Job) => void;
    variant?: 'grid' | 'list';
}

const JobCard = ({ job, onClick, variant = 'grid' }: JobCardProps) => {
    // Generate a deterministic random gradient based on facility name
    const getRandomGradient = (name: string) => {
        const colors = [
            'from-primary-400 to-primary-600',
            'from-accent-400 to-accent-600',
            'from-emerald-400 to-teal-500',
            'from-violet-400 to-purple-500',
            'from-amber-400 to-orange-500',
        ];
        const index = name.charCodeAt(0) % colors.length;
        return colors[index];
    };

    return (
        <div
            onClick={() => onClick(job)}
            className={`group bg-white rounded-2xl border border-slate-100 overflow-hidden cursor-pointer hover:shadow-xl hover:shadow-primary-900/5 hover:-translate-y-1 hover:border-primary-200 transition-all duration-300 flex ${variant === 'list' ? 'flex-row h-[160px]' : 'flex-col h-full'}`}
        >
            {/* Cover Image Area */}
            <div className={`${variant === 'list' ? 'w-[140px] h-full p-4 flex-col justify-center' : 'h-[110px] p-5 flex items-start justify-between'} bg-gradient-to-br ${getRandomGradient(job.facilityName)} relative flex`}>
                <div className="absolute inset-0 bg-white/5 group-hover:bg-transparent transition-colors" />

                {/* Badge */}
                <span className={`relative inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold bg-white/90 text-primary-900 backdrop-blur-md shadow-sm ${variant === 'list' ? 'mb-2 self-start' : ''}`}>
                    {job.jobType}
                </span>

                <button className={`relative p-2 rounded-full bg-white/20 hover:bg-white/40 text-white transition-colors backdrop-blur-sm ${variant === 'list' ? 'absolute bottom-3 right-3' : ''}`}>
                    <Bookmark className="w-4 h-4" />
                </button>
            </div>

            {/* Content */}
            <div className={`p-6 flex flex-col flex-1 ${variant === 'list' ? 'justify-center' : ''}`}>
                <div className="flex-1">
                    <h3 className={`font-bold text-slate-900 mb-2 leading-snug group-hover:text-primary-600 transition-colors ${variant === 'list' ? 'text-xl line-clamp-1' : 'text-[17px] line-clamp-2'}`}>
                        {job.title}
                    </h3>

                    <div className="flex items-center text-[13px] text-slate-500 font-medium mb-4">
                        <Building2 className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                        <span className="truncate max-w-[180px]">{job.facilityName}</span>
                    </div>
                </div>

                <div className={`flex items-center justify-between text-[13px] text-slate-500 ${variant === 'list' ? 'mt-0' : 'mt-4 pt-4 border-t border-slate-50'}`}>
                    <div className="flex items-center gap-3">
                        <div className="flex items-center">
                            <MapPin className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                            <span className="truncate">{job.region.split(' ')[0]} {job.region.split(' ')[1]}</span>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className="bg-slate-50 text-slate-600 px-2 py-1 rounded-md text-[11px] font-medium border border-slate-100 group-hover:border-primary-100 group-hover:bg-primary-50 group-hover:text-primary-700 transition-colors">
                                경력 {job.experience}
                            </span>
                        </div>
                    </div>

                    <span className="flex items-center text-slate-400 text-[11px]">
                        <Eye className="w-3.5 h-3.5 mr-1" />
                        {Math.floor(Math.random() * 200 + 50)}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default JobCard;
