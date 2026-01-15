import { useState, useMemo } from 'react';
import JobCard from '../components/JobCard';
import FilterBar from '../components/FilterBar';
import JobDetailModal from '../components/JobDetailModal';
import { useJobs } from '../hooks/useJobs';
import type { FilterState, Job } from '../types';
import { Loader2, Search, LayoutGrid, List } from 'lucide-react';

const Home = () => {
    const { jobs, loading } = useJobs();
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [filters, setFilters] = useState<FilterState>({
        region: [],
        jobType: [],
        searchQuery: '',
    });

    // Extract unique regions and job types for filter options
    const regions = useMemo(() => {
        const unique = new Set(jobs.map(j => j.region.split(' ')[0]).filter(Boolean));
        return Array.from(unique).sort();
    }, [jobs]);

    const jobTypes = useMemo(() => {
        const unique = new Set(jobs.map(j => j.jobType).filter(Boolean));
        return Array.from(unique).sort();
    }, [jobs]);

    const filteredJobs = useMemo(() => {
        return jobs.filter(job => {
            // 1. Search Query
            if (filters.searchQuery) {
                const query = filters.searchQuery.toLowerCase();
                const titleMatch = job.title.toLowerCase().includes(query);
                const facilityMatch = job.facilityName.toLowerCase().includes(query);
                if (!titleMatch && !facilityMatch) return false;
            }

            // 2. Region
            if (filters.region.length > 0) {
                const jobMainRegion = job.region.split(' ')[0];
                if (!filters.region.includes(jobMainRegion)) return false;
            }

            // 3. Job Type
            if (filters.jobType.length > 0) {
                if (!filters.jobType.includes(job.jobType)) return false;
            }

            return true;
        });
    }, [jobs, filters]);

    return (
        <>
            {/* Premium Hero Section */}
            <div className="relative bg-gradient-to-b from-primary-50 to-white pt-20 pb-32 px-4 overflow-hidden">
                {/* Abstract Background Shapes */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                    <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-primary-200/40 rounded-full blur-3xl opacity-60" />
                    <div className="absolute top-[20%] -left-[10%] w-[400px] h-[400px] bg-accent-200/30 rounded-full blur-3xl opacity-50" />
                </div>

                <div className="relative max-w-4xl mx-auto text-center z-10">
                    <span className="inline-block py-1 px-3 rounded-full bg-white/50 border border-primary-100 text-primary-600 text-sm font-semibold mb-6 animate-fade-in shadow-sm backdrop-blur-sm">
                        NO.1 유아교육 구인구직 플랫폼
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight animate-slide-up">
                        선생님과 원장님을 위한<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500">
                            가장 확실한 연결
                        </span>
                    </h1>
                    <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        검증된 교육 기관과 실력 있는 선생님이 만나는 곳,<br className="hidden sm:block" />
                        아이들림에서 새로운 시작을 꿈꾸세요.
                    </p>

                    <div className="relative max-w-2xl mx-auto shadow-xl shadow-primary-500/10 rounded-full animate-scale-in" style={{ animationDelay: '0.2s' }}>
                        <input
                            type="text"
                            placeholder="지역, 시설명, 키워드로 찾아보세요 (예: 강남구 어린이집)"
                            value={filters.searchQuery}
                            onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                            className="w-full px-8 py-5 rounded-full border border-white bg-white/80 backdrop-blur-xl focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 text-lg placeholder-slate-400 transition-all pl-16 pr-6"
                        />
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 w-6 h-6" />
                        <button className="absolute right-2 top-2 bottom-2 px-6 bg-primary-600 hover:bg-primary-700 text-white rounded-full font-semibold transition-colors">
                            검색
                        </button>
                    </div>
                </div>
            </div>

            <FilterBar
                filters={filters}
                setFilters={setFilters}
                regions={regions}
                jobTypes={jobTypes}
            />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="mb-8 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                        전체 채용 공고 <span className="bg-accent-50 text-accent-700 px-2.5 py-0.5 rounded-full text-sm font-extrabold">{filteredJobs.length}</span>
                    </h2>
                    <div className="flex items-center gap-4">
                        {/* View Toggle */}
                        <div className="flex bg-slate-100 p-1 rounded-lg">
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`p-1.5 rounded-md transition-all ${viewMode === 'grid' ? 'bg-white shadow text-primary-600' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                <LayoutGrid className="w-5 h-5" />
                            </button>
                            <button
                                onClick={() => setViewMode('list')}
                                className={`p-1.5 rounded-md transition-all ${viewMode === 'list' ? 'bg-white shadow text-primary-600' : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                <List className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="h-4 w-px bg-slate-200" />

                        {/* Sort Options */}
                        <select className="text-sm border-none bg-transparent font-medium text-slate-500 cursor-pointer focus:ring-0 hover:text-slate-900 transition-colors">
                            <option>최신순</option>
                            <option>인기순</option>
                            <option>마감임박순</option>
                        </select>
                    </div>
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center h-80">
                        <Loader2 className="w-10 h-10 text-primary-500 animate-spin mb-4" />
                        <p className="text-slate-500 font-medium animate-pulse">채용 공고를 불러오는 중입니다...</p>
                    </div>
                ) : filteredJobs.length > 0 ? (
                    <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-4' : 'grid-cols-1'}`}>
                        {filteredJobs.map((job, index) => (
                            <div key={job.id} className="animate-slide-up" style={{ animationDelay: `${index * 0.05}s` }}>
                                <JobCard
                                    job={job}
                                    onClick={setSelectedJob}
                                    variant={viewMode}
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="py-32 text-center rounded-2xl border-2 border-dashed border-slate-100 bg-slate-50/50">
                        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white shadow-sm mb-6">
                            <Search className="w-10 h-10 text-slate-300" />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">검색 결과가 없습니다</h3>
                        <p className="text-slate-500">필터를 변경하거나 다른 키워드로 검색해보세요.</p>
                    </div>
                )}
            </main>

            <JobDetailModal
                job={selectedJob}
                onClose={() => setSelectedJob(null)}
            />
        </>
    );
};

export default Home;
