import { useEffect, useRef, useState } from 'react'
import Profile from './profile.tsx'
import './index.css'

type CareerTab = 'web-dev' | '3d-animation'

function App() {
    const [activeCareer, setActiveCareer] = useState<CareerTab>('web-dev')
    const webDevTabRef = useRef<HTMLButtonElement>(null)
    const animationTabRef = useRef<HTMLButtonElement>(null)
    const webDevPanelRef = useRef<HTMLDivElement>(null)
    const animationPanelRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const webPanel = webDevPanelRef.current
        const animPanel = animationPanelRef.current
        const onWebMatch = () => setActiveCareer('web-dev')
        const onAnimMatch = () => setActiveCareer('3d-animation')

        webPanel?.addEventListener('beforematch', onWebMatch)
        animPanel?.addEventListener('beforematch', onAnimMatch)
        return () => {
            webPanel?.removeEventListener('beforematch', onWebMatch)
            animPanel?.removeEventListener('beforematch', onAnimMatch)
        }
    }, [])

    const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft' || e.key === 'Home' || e.key === 'End') {
            e.preventDefault()
            let nextTab: CareerTab
            if (e.key === 'Home') {
                nextTab = 'web-dev'
            } else if (e.key === 'End') {
                nextTab = '3d-animation'
            } else {
                nextTab = activeCareer === 'web-dev' ? '3d-animation' : 'web-dev'
            }
            setActiveCareer(nextTab)
            if (nextTab === 'web-dev') {
                webDevTabRef.current?.focus()
            } else {
                animationTabRef.current?.focus()
            }
        }
    }

    // Web Development projects & career highlights
    const webDevItems = [
        {
            title: "Grow ECommerce",
            role: "Ecommerce and Sales Inventory Management",
            status: "In Progress",
            progress: 75,
            link: "https://growecommerce.com",
            thumbnail: "https://api.microlink.io/?url=https%3A%2F%2Fgrowecommerce.com&screenshot=true&meta=false&embed=screenshot.url",
        },
        {
            title: "My Little POS",
            role: "Point of Sale System",
            status: "Production",
            progress: 100,
            link: "https://my.little-pos.com",
            thumbnail: "https://api.microlink.io/?url=https%3A%2F%2Fmy.little-pos.com&screenshot=true&meta=false&embed=screenshot.url",
        },
        {
            title: "MCDM-DDS",
            role: "An MCDM-Driven Decision Support System for Equitable Resource Allocation and Profiling in Small-Scale Fisheries",
            status: "Production",
            progress: 100,
            link: "https://mcdm-dds.little-pos.com",
            thumbnail: "https://api.microlink.io/?url=https%3A%2F%2Fmcdm-dds.little-pos.com&screenshot=true&meta=false&embed=screenshot.url",
        },
        {
            title: "School Library System",
            role: "Summary from lists of related resources",
            status: "Draft",
            progress: 100,
            link: "https://github.com/orgs/school-project-hub/repositories",
            thumbnail: "https://api.microlink.io/?url=https%3A%2F%2Fgithub.com%2Forgs%2Fschool-project-hub%2Frepositories&screenshot=true&meta=false&embed=screenshot.url",
        },
        {
            title: "Bookings & Reservations System",
            role: "Summary from lists of related resources",
            status: "Draft",
            progress: 100,
            link: "https://github.com/orgs/school-project-hub/repositories",
            thumbnail: "https://api.microlink.io/?url=https%3A%2F%2Fgithub.com%2Forgs%2Fschool-project-hub%2Frepositories&screenshot=true&meta=false&embed=screenshot.url",
        },
        {
            title: "Queue Management System",
            role: "Summary from lists of related resources",
            status: "Draft",
            progress: 100,
            link: "https://github.com/orgs/school-project-hub/repositories",
            thumbnail: "https://api.microlink.io/?url=https%3A%2F%2Fgithub.com%2Forgs%2Fschool-project-hub%2Frepositories&screenshot=true&meta=false&embed=screenshot.url",
        },
    ];

    // 3D Animation projects & career highlights
    const animationItems = [
        { title: "Character Rigging & Walk Cycle", role: "Character Animation", status: "Completed", progress: 100 },
        { title: "Sci-Fi Environment Flythrough", role: "3D Layout & Lighting", status: "In Progress", progress: 80 },
        { title: "Product Motion Showcase", role: "3D Motion Graphics", status: "Production", progress: 95 },
        { title: "Facial Expression & Lip Sync Reel", role: "Character Performance", status: "Review", progress: 90 },
        { title: "Mecha Combat Sequence", role: "Keyframe & VFX Animation", status: "In Progress", progress: 65 },
        { title: "Stylized Short Film Previs", role: "Storyboarding & Layout", status: "Planning", progress: 30 },
    ];

    const getStatusBadgeClass = (status: string) => {
        if (status === 'Completed' || status === 'Production') return 'bg-green-100 text-green-800'
        if (status === 'In Progress') return 'bg-blue-100 text-blue-800'
        if (status === 'Review') return 'bg-yellow-100 text-yellow-800'
        return 'bg-gray-100 text-gray-800'
    }

    const blogPosts = [
        { title: "Getting Started with React", date: "2024-01-15", excerpt: "A comprehensive guide to building modern web applications with React..." },
        { title: "TypeScript Best Practices", date: "2024-01-10", excerpt: "Learn how to write better TypeScript code with these proven patterns..." },
        { title: "CSS Grid vs Flexbox", date: "2024-01-05", excerpt: "Understanding when to use CSS Grid and when to use Flexbox for layouts..." },
        { title: "Modern JavaScript Features", date: "2023-12-28", excerpt: "Exploring the latest JavaScript features that every developer should know..." },
        { title: "Building Responsive Designs", date: "2023-12-20", excerpt: "Creating beautiful, responsive web designs that work on all devices..." },
        { title: "State Management in React", date: "2023-12-15", excerpt: "Comparing different state management solutions for React applications..." },
        { title: "Performance Optimization Tips", date: "2023-12-10", excerpt: "Techniques to improve your web application's performance and user experience..." },
        { title: "Testing React Components", date: "2023-12-05", excerpt: "Best practices for testing React components with modern testing tools..." },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="flex flex-col lg:flex-row gap-1 p-2 max-w-full mx-auto">
                {/* Profile Section */}
                <div className="w-full lg:w-80 bg-white shadow-lg rounded-lg overflow-hidden">
                    <Profile />
                </div>

                {/* CAREERS Section */}
                <div className="flex-1 bg-white shadow-lg rounded-lg overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <h2 className="text-2xl font-bold text-gray-800 tracking-wide">CAREERS</h2>
                        <p className="text-gray-600 mt-1">Career tracks, projects, and milestones</p>

                        {/* Career Switching Tab Buttons */}
                        <div
                            role="tablist"
                            aria-label="Career tracks"
                            onKeyDown={handleTabKeyDown}
                            {...({ focusgroup: 'tablist nomemory' } as Record<string, string>)}
                            className="flex overflow-x-auto mt-4 gap-3"
                        >
                            <button
                                ref={webDevTabRef}
                                type="button"
                                role="tab"
                                id="career-tab-web-dev"
                                aria-selected={activeCareer === 'web-dev'}
                                tabIndex={activeCareer === 'web-dev' ? 0 : -1}
                                onClick={() => setActiveCareer('web-dev')}
                                {...(activeCareer === 'web-dev' ? { focusgroupstart: '' } : {})}
                                className="relative flex-none overflow-hidden px-5 py-2.5 rounded-xl text-sm font-semibold border border-blue-200 bg-blue-50 text-blue-700 shadow-sm hover:bg-blue-100 hover:border-blue-300 hover:shadow transition-all duration-200 cursor-pointer aria-selected:bg-gradient-to-r aria-selected:from-blue-600 aria-selected:to-indigo-600 aria-selected:text-white aria-selected:border-blue-700 aria-selected:shadow-md aria-selected:after:content-[''] aria-selected:after:absolute aria-selected:after:inset-x-3 aria-selected:after:bottom-1 aria-selected:after:border-b-2 aria-selected:after:border-white/90"
                            >
                                💻 Web Development
                            </button>
                            <button
                                ref={animationTabRef}
                                type="button"
                                role="tab"
                                id="career-tab-3d-animation"
                                aria-selected={activeCareer === '3d-animation'}
                                tabIndex={activeCareer === '3d-animation' ? 0 : -1}
                                onClick={() => setActiveCareer('3d-animation')}
                                {...(activeCareer === '3d-animation' ? { focusgroupstart: '' } : {})}
                                className="relative flex-none overflow-hidden px-5 py-2.5 rounded-xl text-sm font-semibold border border-purple-200 bg-purple-50 text-purple-700 shadow-sm hover:bg-purple-100 hover:border-purple-300 hover:shadow transition-all duration-200 cursor-pointer aria-selected:bg-gradient-to-r aria-selected:from-purple-600 aria-selected:to-fuchsia-600 aria-selected:text-white aria-selected:border-purple-700 aria-selected:shadow-md aria-selected:after:content-[''] aria-selected:after:absolute aria-selected:after:inset-x-3 aria-selected:after:bottom-1 aria-selected:after:border-b-2 aria-selected:after:border-white/90"
                            >
                                🎬 3D Animation
                            </button>
                        </div>
                    </div>

                    {/* Scrollable Career Views Container */}
                    <div className="h-96 lg:h-[calc(100vh-12rem)] overflow-y-auto">
                        {/* Web Development View */}
                        <div
                            ref={webDevPanelRef}
                            role="tabpanel"
                            aria-labelledby="career-tab-web-dev"
                            tabIndex={activeCareer === 'web-dev' ? 0 : undefined}
                            {...(activeCareer !== 'web-dev' ? { hidden: 'until-found' as unknown as boolean } : {})}
                        >
                            <div className="p-6 space-y-4">
                                <div className="flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-xl p-4">
                                    <div>
                                        <h3 className="text-base font-bold text-blue-900">Full-Stack Web Development</h3>
                                    </div>
                                    <span className="px-3 py-1 bg-white text-blue-700 border border-blue-200 rounded-full text-xs font-semibold shadow-sm">
                                        3+ Years Exp
                                    </span>
                                </div>

                                {webDevItems.map((item, index) => {
                                    const thumbnailSrc =
                                        item.thumbnail ||
                                        `https://api.microlink.io/?url=${encodeURIComponent(item.link)}&screenshot=true&meta=false&embed=screenshot.url`
                                    let hostname = item.link
                                    try {
                                        hostname = new URL(item.link).hostname
                                    } catch {
                                        // fallback to raw link string
                                    }

                                    return (
                                        <div key={index} className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-blue-200 hover:shadow-md transition-all duration-200">
                                            <div className="flex flex-col sm:flex-row gap-4">
                                                {/* Website Thumbnail Preview */}
                                                {item.link && (
                                                    <a
                                                        href={item.link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="group relative block w-full sm:w-44 h-28 shrink-0 rounded-lg overflow-hidden border border-gray-200 bg-white shadow-xs"
                                                    >
                                                        {/* Mini Browser Header */}
                                                        <div className="flex items-center gap-1.5 px-2 py-1 bg-gray-100 border-b border-gray-200">
                                                            <span className="w-2 h-2 rounded-full bg-red-400"></span>
                                                            <span className="w-2 h-2 rounded-full bg-yellow-400"></span>
                                                            <span className="w-2 h-2 rounded-full bg-green-400"></span>
                                                            <span className="ml-1 text-[10px] text-gray-500 truncate">{hostname}</span>
                                                        </div>
                                                        <img
                                                            src={thumbnailSrc}
                                                            alt={`${item.title} website thumbnail`}
                                                            loading="lazy"
                                                            className="w-full h-[calc(100%-1.25rem)] object-cover object-top group-hover:scale-105 transition-transform duration-300"
                                                        />
                                                        <div className="absolute inset-0 bg-blue-900/0 group-hover:bg-blue-900/20 transition-colors duration-200 flex items-center justify-center">
                                                            <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 px-2.5 py-1 rounded-md bg-black/75 text-white text-[11px] font-semibold">
                                                                Open Preview ↗
                                                            </span>
                                                        </div>
                                                    </a>
                                                )}

                                                {/* Project Info & Progress */}
                                                <div className="flex-1 min-w-0 flex flex-col justify-between">
                                                    <div>
                                                        <div className="flex justify-between items-start gap-2 mb-2">
                                                            <div>
                                                                <h3 className="font-semibold text-gray-800">{item.title}</h3>
                                                                <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{item.role}</p>
                                                            </div>
                                                            <span className={`shrink-0 px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(item.status)}`}>
                                                                {item.status}
                                                            </span>
                                                        </div>
                                                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                                                            <div
                                                                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                                                style={{ width: `${item.progress}%` }}
                                                            ></div>
                                                        </div>
                                                    </div>

                                                    <p className="text-sm text-gray-600 mt-3">{item.progress}% complete</p>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })}

                            </div>
                        </div>

                        {/* 3D Animation View */}
                        <div
                            ref={animationPanelRef}
                            role="tabpanel"
                            aria-labelledby="career-tab-3d-animation"
                            tabIndex={activeCareer === '3d-animation' ? 0 : undefined}
                            {...(activeCareer !== '3d-animation' ? { hidden: 'until-found' as unknown as boolean } : {})}
                        >
                            <div className="p-6 space-y-4">
                                <div className="flex items-center justify-between bg-gradient-to-r from-purple-50 to-fuchsia-50 border border-purple-100 rounded-xl p-4">
                                    <div>
                                        <h3 className="text-base font-bold text-purple-900">3D Animation & Motion Design</h3>
                                    </div>
                                    <span className="px-3 py-1 bg-white text-purple-700 border border-purple-200 rounded-full text-xs font-semibold shadow-sm">
                                        Creative Track
                                    </span>
                                </div>

                                {animationItems.map((item, index) => (
                                    <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className="font-semibold text-gray-800">{item.title}</h3>
                                                <p className="text-xs text-gray-500">{item.role}</p>
                                            </div>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadgeClass(item.status)}`}>
                                                {item.status}
                                            </span>
                                        </div>
                                        <div className="w-full bg-gray-200 rounded-full h-2">
                                            <div
                                                className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                                                style={{ width: `${item.progress}%` }}
                                            ></div>
                                        </div>
                                        <p className="text-sm text-gray-600 mt-2">{item.progress}% complete</p>
                                    </div>
                                ))}

                                <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-lg p-6 border border-purple-200">
                                    <h3 className="font-semibold text-gray-800 mb-3">Recent 3D Animation Activity</h3>
                                    <div className="space-y-2 text-sm text-gray-600">
                                        <p>• Finalized inverse kinematics (IK/FK) character rig controls</p>
                                        <p>• Rendered high-resolution lighting pass for Sci-Fi Flythrough</p>
                                        <p>• Polished facial blendshapes and phoneme lip-sync timing</p>
                                        <p>• Optimized scene polygon count and shader materials</p>
                                    </div>
                                </div>

                                <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg p-6 border border-amber-200">
                                    <h3 className="font-semibold text-gray-800 mb-3">3D Animation Highlights</h3>
                                    <div className="space-y-2 text-sm text-gray-600">
                                        <p>🎬 Smooth 60 FPS character & mechanical motion cycles</p>
                                        <p>🦴 Custom skeletal rigging and weight painting pipeline</p>
                                        <p>✨ Physically based rendering (PBR) lighting and compositing</p>
                                        <p>🎨 End-to-end 3D asset creation from blockout to final render</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mini-Blog Section */}
                <div className="w-full lg:w-96 bg-white shadow-lg rounded-lg overflow-hidden">
                    <div className="p-6 border-b border-gray-200">
                        <h2 className="text-2xl font-bold text-gray-800">Mini Blog</h2>
                        <p className="text-gray-600 mt-1">Latest thoughts and insights</p>
                    </div>

                    {/* Scrollable Blog Content */}
                    <div className="h-96 lg:h-[calc(100vh-12rem)] overflow-y-auto p-6 space-y-6">
                        {blogPosts.map((post, index) => (
                            <article key={index} className="border-b border-gray-100 pb-4 last:border-b-0">
                                <h3 className="font-semibold text-gray-800 mb-2 hover:text-blue-600 cursor-pointer transition-colors">
                                    {post.title}
                                </h3>
                                <p className="text-xs text-gray-500 mb-2">{post.date}</p>
                                <p className="text-sm text-gray-600 leading-relaxed">{post.excerpt}</p>
                                <button className="text-blue-600 text-xs font-medium mt-2 hover:text-blue-800 transition-colors">
                                    Read more →
                                </button>
                            </article>
                        ))}

                        {/* Load more section */}
                        <div className="text-center py-4">
                            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                                Load More Posts
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App
