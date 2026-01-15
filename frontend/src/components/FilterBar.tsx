import { useRef, useEffect, useState } from 'react';
import { ChevronDown, RefreshCw } from 'lucide-react';
import type { FilterState } from '../types';

interface FilterBarProps {
    filters: FilterState;
    setFilters: (filters: FilterState) => void;
    regions: string[];
    jobTypes: string[];
}

const FilterBar = ({ filters, setFilters, regions, jobTypes }: FilterBarProps) => {
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setActiveDropdown(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleDropdown = (name: string) => {
        setActiveDropdown(activeDropdown === name ? null : name);
    };

    const toggleRegion = (region: string) => {
        const newRegions = filters.region.includes(region)
            ? filters.region.filter(r => r !== region)
            : [...filters.region, region];
        setFilters({ ...filters, region: newRegions });
    };

    const toggleJobType = (type: string) => {
        const newTypes = filters.jobType.includes(type)
            ? filters.jobType.filter(t => t !== type)
            : [...filters.jobType, type];
        setFilters({ ...filters, jobType: newTypes });
    };

    return (
        <div ref={dropdownRef} className="sticky top-16 z-40 bg-white/80 backdrop-blur-md border-b border-primary-100/50 shadow-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                <div className="flex flex-wrap items-center gap-3">
                    {/* Region Filter */}
                    <div className="relative">
                        <button
                            onClick={() => toggleDropdown('region')}
                            className={`flex items-center gap-1.5 px-4 py-2 rounded-full border text-[14px] font-semibold transition-all hover:shadow-md hover:shadow-primary-500/10 
                            ${activeDropdown === 'region' ? 'border-primary-400 bg-primary-50 text-slate-900' : 'border-slate-200 bg-white text-slate-700 hover:border-primary-400 hover:bg-primary-50'}`}
                        >
                            지역
                            <span className="text-accent-600 font-bold ml-0.5">{filters.region.length > 0 ? filters.region.length : ''}</span>
                            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${activeDropdown === 'region' ? 'rotate-180 text-primary-500' : 'group-hover:text-primary-500'}`} />
                        </button>

                        {/* Dropdown */}
                        {activeDropdown === 'region' && (
                            <div className="absolute top-full left-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50 animate-fade-in">
                                <div className="max-h-64 overflow-y-auto custom-scrollbar">
                                    <div className="grid grid-cols-2 gap-2">
                                        {regions.map(r => (
                                            <button
                                                key={r}
                                                onClick={() => toggleRegion(r)}
                                                className={`text-left text-sm px-3 py-2 rounded-xl transition-colors ${filters.region.includes(r) ? 'text-white bg-primary-600 font-semibold shadow-md shadow-primary-500/20' : 'text-slate-600 hover:bg-slate-50'}`}
                                            >
                                                {r}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Job Type Filter */}
                    <div className="relative">
                        <button
                            onClick={() => toggleDropdown('jobType')}
                            className={`flex items-center gap-1.5 px-4 py-2 rounded-full border text-[14px] font-semibold transition-all hover:shadow-md hover:shadow-primary-500/10 
                             ${activeDropdown === 'jobType' ? 'border-primary-400 bg-primary-50 text-slate-900' : 'border-slate-200 bg-white text-slate-700 hover:border-primary-400 hover:bg-primary-50'}`}
                        >
                            직종
                            <span className="text-accent-600 font-bold ml-0.5">{filters.jobType.length > 0 ? filters.jobType.length : ''}</span>
                            <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${activeDropdown === 'jobType' ? 'rotate-180 text-primary-500' : 'group-hover:text-primary-500'}`} />
                        </button>

                        {activeDropdown === 'jobType' && (
                            <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50 animate-fade-in">
                                <div className="space-y-1">
                                    {jobTypes.map(t => (
                                        <button
                                            key={t}
                                            onClick={() => toggleJobType(t)}
                                            className={`w-full text-left text-sm px-3 py-2.5 rounded-xl transition-colors ${filters.jobType.includes(t) ? 'text-white bg-primary-600 font-semibold shadow-md shadow-primary-500/20' : 'text-slate-600 hover:bg-slate-50'}`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="h-6 w-px bg-slate-200 mx-1" />

                    {/* Quick Tags - just hardcoded popular ones for demo */}
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar mask-gradient-r">
                        {['경기', '서울', '정교사', '보육교사'].map(tag => (
                            <button
                                key={tag}
                                onClick={() => {
                                    // Logic to toggle these specific filters
                                    if (regions.includes(tag)) toggleRegion(tag);
                                    if (jobTypes.includes(tag)) toggleJobType(tag);
                                }}
                                className={`px-3.5 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap border border-transparent
                    ${filters.region.includes(tag) || filters.jobType.includes(tag)
                                        ? 'bg-accent-50 text-accent-700 border-accent-200 shadow-sm'
                                        : 'bg-slate-100 text-slate-600 hover:bg-white hover:border-slate-300'}`}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={() => setFilters({ region: [], jobType: [], searchQuery: '' })}
                        className="ml-auto p-2 text-slate-400 hover:text-primary-600 rounded-full hover:bg-primary-50 transition-colors"
                        title="필터 초기화"
                    >
                        <RefreshCw className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FilterBar;
