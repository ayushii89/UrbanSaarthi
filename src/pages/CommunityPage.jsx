import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PageTransition from '../components/PageTransition';
import {
    MessageSquare, TrendingUp, Users, Search, ThumbsUp, MessageCircle,
    Send, Flame, Droplets, TrafficCone, Shield, GraduationCap, Leaf,
    Heart, Clock, ChevronUp, Hash, Zap, BarChart3, ClipboardCheck,
    PenTool, Megaphone, Flag, HelpCircle, Podcast, CheckCircle2,
    Play, Pause, Volume2, BookOpen, Target, Award, Star, ArrowRight,
    Check, X, Timer, Mic, Radio, ExternalLink
} from 'lucide-react';

// ─── DEMO DATA ──────────────────────────────────────────────────────

const DISCUSSION_GROUPS = [
    { id: 1, name: 'Water Supply Issues', icon: Droplets, color: '#3b82f6', members: 1247, posts: 89, description: 'Report and discuss water supply problems in your ward' },
    { id: 2, name: 'Roads & Infrastructure', icon: TrafficCone, color: '#f59e0b', members: 2103, posts: 156, description: 'Potholes, broken roads, and infrastructure complaints' },
    { id: 3, name: 'Public Safety', icon: Shield, color: '#ef4444', members: 987, posts: 67, description: 'Crime alerts, safety tips, and neighbourhood watch' },
    { id: 4, name: 'Sanitation & Cleanliness', icon: Leaf, color: '#10b981', members: 1534, posts: 112, description: 'Garbage collection, open drains, and waste management' },
    { id: 5, name: 'Education & Schools', icon: GraduationCap, color: '#8b5cf6', members: 756, posts: 43, description: 'School admission issues, mid-day meal quality, and education' },
    { id: 6, name: 'Environment & Pollution', icon: Leaf, color: '#06b6d4', members: 1890, posts: 198, description: 'Air quality, noise pollution, and environmental concerns' },
];

const TRENDING_TOPICS = [
    { id: 1, title: 'Water shortage in South Delhi — 3 wards affected', upvotes: 342, comments: 56, time: '2h ago', hot: true },
    { id: 2, title: 'New metro line construction causing noise pollution near AIIMS', upvotes: 287, comments: 41, time: '4h ago', hot: true },
    { id: 3, title: 'Stray dog menace near Lajpat Nagar — residents demand action', upvotes: 198, comments: 33, time: '6h ago', hot: false },
    { id: 4, title: 'Pothole-ridden roads in Rohini Sector 11 — MCD unresponsive', upvotes: 176, comments: 28, time: '8h ago', hot: false },
    { id: 5, title: 'Illegal encroachment on footpath near Connaught Place', upvotes: 154, comments: 22, time: '1d ago', hot: false },
];

const RECENT_POSTS = [
    { id: 1, author: 'Priya Verma', avatar: 'PV', avatarColor: '#8b5cf6', ward: 'Ward 23, South Delhi', time: '25 min ago', content: 'The drainage near Saket Metro station has been overflowing for 3 days. I\'ve filed a complaint but no action yet. Has anyone else faced this?', likes: 34, replies: 12, group: 'Sanitation & Cleanliness', liked: false },
    { id: 2, author: 'Amit Singh', avatar: 'AS', avatarColor: '#3b82f6', ward: 'Ward 42, North Delhi', time: '1 hour ago', content: 'Great news! The broken water pipeline in Rohini Sector 15 has been repaired within 48 hours of filing through UrbanSaarthi. The system works! 🎉', likes: 89, replies: 23, group: 'Water Supply Issues', liked: true },
    { id: 3, author: 'Rashmi Devi', avatar: 'RD', avatarColor: '#ef4444', ward: 'Ward 18, East Delhi', time: '3 hours ago', content: 'Street lights have been off in our colony for a week now. Can someone share which department handles this?', likes: 56, replies: 18, group: 'Public Safety', liked: false },
    { id: 4, author: 'Vikram Tiwari', avatar: 'VT', avatarColor: '#f59e0b', ward: 'Ward 56, West Delhi', time: '5 hours ago', content: 'PSA: The flyover construction near Janakpuri West will cause traffic diversions from Monday. Plan alternate routes via Tilak Nagar.', likes: 123, replies: 31, group: 'Roads & Infrastructure', liked: false },
    { id: 5, author: 'Sunita Rao', avatar: 'SR', avatarColor: '#10b981', ward: 'Ward 31, Central Delhi', time: '8 hours ago', content: 'Participated in the tree plantation drive organized via UrbanSaarthi at Lodhi Garden. 200+ saplings planted! 🌱', likes: 201, replies: 45, group: 'Environment & Pollution', liked: true },
];

const POLLS = [
    { id: 1, question: 'What is the most pressing issue in your ward?', options: [{ text: 'Water Supply', votes: 456 }, { text: 'Road Conditions', votes: 389 }, { text: 'Sanitation', votes: 312 }, { text: 'Street Lighting', votes: 198 }], totalVotes: 1355, endsIn: '2 days', active: true },
    { id: 2, question: 'Should the park timings be extended in summer?', options: [{ text: 'Yes, till 9 PM', votes: 723 }, { text: 'No, current is fine', votes: 234 }, { text: 'Till 8 PM only', votes: 189 }], totalVotes: 1146, endsIn: '5 days', active: true },
    { id: 3, question: 'Rate the garbage collection frequency in your area', options: [{ text: 'Excellent (Daily)', votes: 145 }, { text: 'Good (Alternate days)', votes: 367 }, { text: 'Poor (Weekly)', votes: 489 }, { text: 'Very Poor (Irregular)', votes: 312 }], totalVotes: 1313, endsIn: 'Ended', active: false },
];

const TASKS = [
    { id: 1, title: 'Report a pothole in your ward', description: 'Take a photo and report via the Complaints section', points: 10, completions: 1234, category: 'Infrastructure', difficulty: 'Easy' },
    { id: 2, title: 'Plant a sapling in your neighbourhood', description: 'Plant a tree and share a photo as proof', points: 25, completions: 567, category: 'Environment', difficulty: 'Medium' },
    { id: 3, title: 'Attend a ward meeting', description: 'Participate in your next ward meeting and submit feedback', points: 50, completions: 234, category: 'Governance', difficulty: 'Medium' },
    { id: 4, title: 'Spread awareness about water conservation', description: 'Share water-saving tips with 5 neighbours', points: 15, completions: 890, category: 'Awareness', difficulty: 'Easy' },
    { id: 5, title: 'Clean up a public area', description: 'Organize or join a community cleanup drive', points: 30, completions: 345, category: 'Sanitation', difficulty: 'Hard' },
    { id: 6, title: 'Report illegal construction', description: 'Document and report unauthorized buildings to authorities', points: 20, completions: 123, category: 'Governance', difficulty: 'Medium' },
];

const BLOG_POSTS = [
    { id: 1, title: 'How UrbanSaarthi is Transforming Civic Governance in India', author: 'Team UrbanSaarthi', date: 'Mar 30, 2026', readTime: '5 min', excerpt: 'From filing complaints to tracking garbage trucks in real-time, discover how technology is bridging the gap between citizens and government.', likes: 234, category: 'Technology' },
    { id: 2, title: 'My Ward, My Responsibility: A Citizen\'s Guide', author: 'Rajesh Kumar', date: 'Mar 28, 2026', readTime: '4 min', excerpt: 'Every citizen has the power to improve their neighbourhood. Here\'s a practical guide to becoming an active participant in local governance.', likes: 189, category: 'Guide' },
    { id: 3, title: 'Water Crisis in Delhi: Causes, Effects and Solutions', author: 'Dr. Meera Nair', date: 'Mar 25, 2026', readTime: '7 min', excerpt: 'An in-depth analysis of Delhi\'s worsening water crisis and what citizens can do to conserve this precious resource.', likes: 312, category: 'Environment' },
    { id: 4, title: 'Success Story: How Ward 42 Achieved Zero Garbage in 90 Days', author: 'Pooja Sharma', date: 'Mar 22, 2026', readTime: '3 min', excerpt: 'Ward 42\'s residents came together to implement a successful waste management model that other wards can replicate.', likes: 445, category: 'Success Story' },
];

const CAMPAIGNS = [
    { id: 1, title: 'Clean Delhi, Green Delhi', description: 'Join the city-wide cleanliness campaign. Pledge to keep your neighbourhood clean.', participants: 12450, target: 25000, image: '🌿', color: '#10b981', endsIn: '15 days' },
    { id: 2, title: 'Report Every Pothole', description: 'Help map every pothole in Delhi. Take a photo, drop a pin, save a tyre!', participants: 8900, target: 15000, image: '🛣️', color: '#f59e0b', endsIn: '30 days' },
    { id: 3, title: 'Save Water Mission', description: 'Commit to reducing water wastage. Every drop counts for our future.', participants: 15320, target: 20000, image: '💧', color: '#3b82f6', endsIn: '45 days' },
    { id: 4, title: 'Digital Literacy for All', description: 'Teach 5 people in your area to use UrbanSaarthi for civic services.', participants: 4560, target: 10000, image: '📱', color: '#8b5cf6', endsIn: '60 days' },
];

const PLEDGES = [
    { id: 1, title: 'I will not litter in public places', taken: 23456, icon: '🚮' },
    { id: 2, title: 'I will conserve water daily', taken: 18902, icon: '💧' },
    { id: 3, title: 'I will report civic issues actively', taken: 15678, icon: '📢' },
    { id: 4, title: 'I will plant at least one tree this year', taken: 12345, icon: '🌳' },
    { id: 5, title: 'I will use public transport when possible', taken: 9876, icon: '🚌' },
    { id: 6, title: 'I will participate in ward meetings', taken: 7654, icon: '🏛️' },
];

const QUIZ_QUESTIONS = [
    { id: 1, question: 'What is the full form of MCD?', options: ['Municipal Corporation of Delhi', 'Metropolitan City Department', 'Municipal Citizens Division', 'Metro Civic Department'], correct: 0 },
    { id: 2, question: 'Which Act governs the Right to Information in India?', options: ['RTI Act, 2001', 'RTI Act, 2005', 'RTI Act, 2010', 'RTI Act, 2000'], correct: 1 },
    { id: 3, question: 'What is the emergency helpline number in India?', options: ['100', '108', '112', '911'], correct: 2 },
    { id: 4, question: 'Which article of the Indian Constitution deals with Right to Education?', options: ['Article 19', 'Article 21A', 'Article 25', 'Article 32'], correct: 1 },
    { id: 5, question: 'What is the Swachh Bharat Mission primarily focused on?', options: ['Education', 'Healthcare', 'Sanitation & Cleanliness', 'Digital India'], correct: 2 },
];

const PODCASTS = [
    { id: 1, title: 'Mann Ki Baat', host: 'PM Narendra Modi', duration: '30 min', date: 'Latest', plays: 1542000, description: 'The Prime Minister shares his thoughts on national priorities and citizen initiatives.', link: 'https://www.pmindia.gov.in/en/mann-ki-baat/' },
    { id: 2, title: 'MyGov Podcasts', host: 'MyGov India', duration: '25 min', date: 'Weekly', plays: 456780, description: 'Discussions on participatory governance and nation-building programs.', link: 'https://podcast.mygov.in/' },
    { id: 3, title: 'All India Radio News', host: 'Prasar Bharati', duration: '15 min', date: 'Daily', plays: 890000, description: 'Daily news bulletin and discussions on government policies and civic matters.', link: 'https://newsonair.gov.in/' },
    { id: 4, title: 'The Digital Governance Revolution', host: 'Tech & Gov', duration: '25 min', date: 'Mar 20, 2026', plays: 2345, description: 'How platforms like UrbanSaarthi are democratizing civic engagement.', link: '#' },
];


// ─── ENGAGEMENT NAV ITEMS ──────────────────────────────────────
const SECTIONS = [
    { id: 'feed', label: 'Discuss', icon: MessageSquare, color: '#3b82f6' },
    { id: 'poll', label: 'Poll/Survey', icon: BarChart3, color: '#f59e0b' },
    { id: 'task', label: 'Do/Task', icon: ClipboardCheck, color: '#10b981' },
    { id: 'blog', label: 'Blog', icon: PenTool, color: '#ef4444' },
    { id: 'campaign', label: 'Campaign', icon: Megaphone, color: '#6366f1' },
    { id: 'pledge', label: 'Pledge', icon: Flag, color: '#ec4899' },
    { id: 'quiz', label: 'Quiz', icon: HelpCircle, color: '#8b5cf6' },
    { id: 'podcast', label: 'Podcast', icon: Podcast, color: '#f97316' },
    { id: 'trending', label: 'Trending', icon: TrendingUp, color: '#06b6d4' },
];


export default function CommunityPage() {
    const [activeSection, setActiveSection] = useState('feed');
    const [searchTerm, setSearchTerm] = useState('');
    const [newPost, setNewPost] = useState('');
    const [posts, setPosts] = useState(RECENT_POSTS);
    const [likedTopics, setLikedTopics] = useState({});
    const [votedPolls, setVotedPolls] = useState({});
    const [completedTasks, setCompletedTasks] = useState({});
    const [takenPledges, setTakenPledges] = useState({});
    const [quizState, setQuizState] = useState({ started: false, currentQ: 0, score: 0, answers: {}, finished: false });
    const [playingPodcast, setPlayingPodcast] = useState(null);

    const citizenData = useMemo(() => {
        try { return JSON.parse(sessionStorage.getItem('urbansaarthi_citizen') || '{}'); } catch { return {}; }
    }, []);

    // ─── HANDLERS ────────────────────────────────────
    const handlePostSubmit = () => {
        if (!newPost.trim()) return;
        setPosts([{ id: Date.now(), author: citizenData.name || 'Anonymous', avatar: (citizenData.name || 'A').split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2), avatarColor: '#10b981', ward: citizenData.ward || 'Your Ward', time: 'Just now', content: newPost, likes: 0, replies: 0, group: 'General', liked: false }, ...posts]);
        setNewPost('');
    };

    const toggleLike = (postId) => {
        setPosts(posts.map(p => p.id === postId ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 } : p));
    };

    const voteOnPoll = (pollId, optionIdx) => {
        if (votedPolls[pollId] !== undefined) return;
        setVotedPolls(prev => ({ ...prev, [pollId]: optionIdx }));
    };

    const toggleTask = (taskId) => setCompletedTasks(prev => ({ ...prev, [taskId]: !prev[taskId] }));
    const togglePledge = (pledgeId) => setTakenPledges(prev => ({ ...prev, [pledgeId]: !prev[pledgeId] }));
    const toggleTopicUpvote = (topicId) => setLikedTopics(prev => ({ ...prev, [topicId]: !prev[topicId] }));

    const answerQuiz = (qIdx, ansIdx) => {
        if (quizState.answers[qIdx] !== undefined) return;
        const isCorrect = QUIZ_QUESTIONS[qIdx].correct === ansIdx;
        setQuizState(prev => ({
            ...prev,
            answers: { ...prev.answers, [qIdx]: ansIdx },
            score: isCorrect ? prev.score + 1 : prev.score,
            ...(Object.keys(prev.answers).length + 1 === QUIZ_QUESTIONS.length ? { finished: true } : {}),
        }));
    };

    const nextQuestion = () => {
        if (quizState.currentQ < QUIZ_QUESTIONS.length - 1) {
            setQuizState(prev => ({ ...prev, currentQ: prev.currentQ + 1 }));
        }
    };

    const resetQuiz = () => setQuizState({ started: false, currentQ: 0, score: 0, answers: {}, finished: false });

    const filteredPosts = posts.filter(p => p.content.toLowerCase().includes(searchTerm.toLowerCase()) || p.author.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <PageTransition>
            {/* Hero */}
            <section className="relative py-8 sm:py-10 bg-gradient-to-br from-violet-50 via-white to-orange-50/50">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 text-center">
                    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 font-bold text-[11px] mb-3 uppercase tracking-widest">
                            👥 Citizen Engagement
                        </span>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-slate-900 mb-2 tracking-tight">
                            Citizen <span className="font-bold text-violet-500">Community</span>
                        </h1>
                        <p className="text-sm sm:text-base text-slate-500 max-w-lg mx-auto font-medium">
                            Participate in nation-building activities — inspired by MyGov
                        </p>
                    </motion.div>
                </div>
            </section>

            <section className="pb-20 pt-2">
                <div className="max-w-5xl mx-auto px-4 sm:px-6">
                    {/* ─── ICON NAV BAR (MyGov style) ──────────────── */}
                    <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 py-4">
                        {SECTIONS.map((sec, i) => {
                            const Icon = sec.icon;
                            const isActive = activeSection === sec.id;
                            return (
                                <motion.button
                                    key={sec.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.04 }}
                                    onClick={() => setActiveSection(sec.id)}
                                    className="flex flex-col items-center gap-2 cursor-pointer border-none bg-transparent p-0 group"
                                >
                                    <div
                                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center transition-all duration-300 shadow-sm"
                                        style={{
                                            background: isActive ? sec.color : `${sec.color}12`,
                                            border: isActive ? `2.5px solid ${sec.color}` : '2.5px solid transparent',
                                            transform: isActive ? 'translateY(-3px) scale(1.08)' : 'scale(1)',
                                            boxShadow: isActive ? `0 6px 20px ${sec.color}30` : '0 1px 3px rgba(0,0,0,0.05)',
                                        }}
                                    >
                                        <Icon className="w-6 h-6 sm:w-7 sm:h-7 transition-colors" style={{ color: isActive ? '#fff' : sec.color }} strokeWidth={1.8} />
                                    </div>
                                    <span
                                        className="text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-all duration-300 px-3 py-1 rounded-lg"
                                        style={{
                                            color: isActive ? sec.color : '#64748b',
                                            background: isActive ? `${sec.color}12` : 'transparent',
                                            border: isActive ? `1.5px solid ${sec.color}30` : '1.5px solid transparent',
                                            boxShadow: isActive ? `0 1px 4px ${sec.color}10` : 'none',
                                        }}
                                    >
                                        {sec.label}
                                    </span>
                                </motion.button>
                            );
                        })}
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div key={activeSection} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }}>

                        {/* ═══════ DISCUSS / FEED ═══════ */}
                        {activeSection === 'feed' && (
                            <div>
                                <div className="mb-5 relative">
                                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input type="text" placeholder="Search posts, authors, or groups..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                                        className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 font-medium outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20 transition-all" />
                                </div>
                                <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 mb-5">
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 rounded-full bg-violet-500 flex items-center justify-center text-white text-xs font-black shrink-0">
                                            {(citizenData.name || 'Y').split(' ').map(w => w[0]).join('').slice(0, 2)}
                                        </div>
                                        <div className="flex-1">
                                            <textarea placeholder="Share a problem or discussion..." value={newPost} onChange={e => setNewPost(e.target.value)} rows={3}
                                                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 font-medium outline-none resize-none focus:border-violet-400 focus:ring-2 focus:ring-violet-400/20" />
                                            <div className="flex items-center justify-between mt-3">
                                                <span className="text-[10px] text-slate-400 font-medium">Posting as <span className="font-bold text-slate-600">{citizenData.name || 'Anonymous'}</span></span>
                                                <button onClick={handlePostSubmit} disabled={!newPost.trim()}
                                                    className={`px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-1.5 cursor-pointer border-none transition-all active:scale-95 ${newPost.trim() ? 'bg-violet-500 text-white shadow-md hover:bg-violet-600' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}>
                                                    <Send className="w-3.5 h-3.5" /> Post
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {filteredPosts.map((post, i) => (
                                        <motion.div key={post.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                                            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 sm:p-5 hover:shadow-md transition-shadow">
                                            <div className="flex items-start gap-3">
                                                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-black shrink-0" style={{ background: post.avatarColor }}>{post.avatar}</div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 flex-wrap">
                                                        <span className="font-bold text-sm text-slate-800">{post.author}</span>
                                                        <span className="text-[10px] text-slate-400">· {post.ward}</span>
                                                        <span className="text-[10px] text-slate-400 flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" /> {post.time}</span>
                                                    </div>
                                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-slate-100 text-[10px] font-bold text-slate-500 mt-1"><Hash className="w-2.5 h-2.5" /> {post.group}</span>
                                                    <p className="text-sm text-slate-700 leading-relaxed m-0 mt-2 mb-3">{post.content}</p>
                                                    <div className="flex items-center gap-4">
                                                        <button onClick={() => toggleLike(post.id)} className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg cursor-pointer border-none transition-all ${post.liked ? 'bg-red-50 text-red-500' : 'bg-slate-50 text-slate-500 hover:bg-red-50 hover:text-red-400'}`}>
                                                            <Heart className={`w-3.5 h-3.5 ${post.liked ? 'fill-current' : ''}`} /> {post.likes}
                                                        </button>
                                                        <span className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-50 text-slate-500">
                                                            <MessageCircle className="w-3.5 h-3.5" /> {post.replies}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ═══════ POLL / SURVEY ═══════ */}
                        {activeSection === 'poll' && (
                            <div className="space-y-5">
                                {POLLS.map((poll, pi) => {
                                    const voted = votedPolls[poll.id];
                                    const totalWithVote = voted !== undefined ? poll.totalVotes + 1 : poll.totalVotes;
                                    return (
                                        <motion.div key={poll.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: pi * 0.08 }}
                                            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
                                            <div className="flex items-center justify-between mb-4">
                                                <h3 className="text-base font-bold text-slate-800 m-0">{poll.question}</h3>
                                                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${poll.active ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                                                    {poll.active ? `⏱ Ends in ${poll.endsIn}` : '✓ Ended'}
                                                </span>
                                            </div>
                                            <div className="space-y-2.5">
                                                {poll.options.map((opt, oi) => {
                                                    const optVotes = opt.votes + (voted === oi ? 1 : 0);
                                                    const pct = Math.round((optVotes / totalWithVote) * 100);
                                                    const isSelected = voted === oi;
                                                    return (
                                                        <button key={oi} onClick={() => poll.active && voteOnPoll(poll.id, oi)} disabled={voted !== undefined || !poll.active}
                                                            className={`w-full text-left p-3.5 rounded-xl border-2 transition-all relative overflow-hidden cursor-pointer ${isSelected ? 'border-violet-500 bg-violet-50' : voted !== undefined ? 'border-slate-100 bg-slate-50' : 'border-slate-200 bg-white hover:border-violet-300 hover:bg-violet-50/30'}`}>
                                                            {voted !== undefined && (
                                                                <div className="absolute inset-0 rounded-xl transition-all duration-700" style={{ width: `${pct}%`, background: isSelected ? 'rgba(139,92,246,0.12)' : 'rgba(148,163,184,0.08)' }} />
                                                            )}
                                                            <div className="flex items-center justify-between relative z-10">
                                                                <span className={`text-sm font-semibold ${isSelected ? 'text-violet-700' : 'text-slate-700'}`}>
                                                                    {isSelected && <Check className="w-4 h-4 inline mr-1.5 text-violet-500" />}
                                                                    {opt.text}
                                                                </span>
                                                                {voted !== undefined && <span className="text-sm font-black text-slate-600">{pct}%</span>}
                                                            </div>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                            <p className="text-xs text-slate-400 mt-3 m-0 font-medium">{totalWithVote.toLocaleString()} total votes</p>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        )}

                        {/* ═══════ DO / TASK ═══════ */}
                        {activeSection === 'task' && (
                            <div className="space-y-4">
                                <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-2xl p-5 text-white mb-2">
                                    <div className="flex items-center gap-3">
                                        <Target className="w-8 h-8 shrink-0" />
                                        <div>
                                            <h3 className="text-lg font-bold m-0">Civic Tasks</h3>
                                            <p className="text-sm text-emerald-100 m-0 mt-0.5">Complete tasks to earn points and improve your ward</p>
                                        </div>
                                        <div className="ml-auto text-right">
                                            <div className="text-2xl font-black">{Object.values(completedTasks).filter(Boolean).length}</div>
                                            <div className="text-[10px] font-bold uppercase tracking-widest text-emerald-200">Completed</div>
                                        </div>
                                    </div>
                                </div>
                                {TASKS.map((task, ti) => {
                                    const done = completedTasks[task.id];
                                    return (
                                        <motion.div key={task.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ti * 0.05 }}
                                            className={`bg-white rounded-2xl border shadow-sm p-5 transition-all ${done ? 'border-emerald-200 bg-emerald-50/30' : 'border-slate-200'}`}>
                                            <div className="flex items-start gap-4">
                                                <button onClick={() => toggleTask(task.id)}
                                                    className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center shrink-0 cursor-pointer transition-all ${done ? 'bg-emerald-500 border-emerald-500 text-white' : 'bg-white border-slate-300 text-transparent hover:border-emerald-400'}`}>
                                                    <CheckCircle2 className="w-5 h-5" />
                                                </button>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 flex-wrap mb-1">
                                                        <h4 className={`text-sm font-bold m-0 ${done ? 'text-emerald-700 line-through' : 'text-slate-800'}`}>{task.title}</h4>
                                                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${task.difficulty === 'Easy' ? 'bg-emerald-100 text-emerald-600' : task.difficulty === 'Medium' ? 'bg-amber-100 text-amber-600' : 'bg-red-100 text-red-600'}`}>{task.difficulty}</span>
                                                    </div>
                                                    <p className="text-xs text-slate-500 m-0 mb-2">{task.description}</p>
                                                    <div className="flex items-center gap-4 text-[10px] text-slate-400 font-medium">
                                                        <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400" /> +{task.points} pts</span>
                                                        <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {task.completions.toLocaleString()} completed</span>
                                                        <span className="px-1.5 py-0.5 rounded bg-slate-100 text-slate-500">{task.category}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        )}

                        {/* ═══════ BLOG ═══════ */}
                        {activeSection === 'blog' && (
                            <div className="space-y-4">
                                {BLOG_POSTS.map((post, bi) => (
                                    <motion.div key={post.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: bi * 0.06 }}
                                        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 hover:shadow-md transition-shadow cursor-pointer group">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-500 text-[10px] font-bold">{post.category}</span>
                                            <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1"><Clock className="w-2.5 h-2.5" /> {post.readTime} read</span>
                                        </div>
                                        <h3 className="text-base sm:text-lg font-bold text-slate-800 m-0 mb-2 group-hover:text-red-500 transition-colors">{post.title}</h3>
                                        <p className="text-sm text-slate-500 m-0 mb-3 leading-relaxed">{post.excerpt}</p>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-2 text-xs text-slate-400 font-medium">
                                                <BookOpen className="w-3.5 h-3.5" />
                                                <span>By <span className="font-semibold text-slate-600">{post.author}</span></span>
                                                <span>· {post.date}</span>
                                            </div>
                                            <div className="flex items-center gap-1.5 text-xs text-slate-400">
                                                <Heart className="w-3 h-3" /> {post.likes}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        )}

                        {/* ═══════ CAMPAIGN ═══════ */}
                        {activeSection === 'campaign' && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                {CAMPAIGNS.map((camp, ci) => {
                                    const pct = Math.round((camp.participants / camp.target) * 100);
                                    return (
                                        <motion.div key={camp.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: ci * 0.08 }}
                                            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 hover:shadow-md transition-all">
                                            <div className="flex items-center gap-3 mb-3">
                                                <div className="text-3xl">{camp.image}</div>
                                                <div><h3 className="text-base font-bold text-slate-800 m-0">{camp.title}</h3><span className="text-[10px] text-slate-400 font-medium">Ends in {camp.endsIn}</span></div>
                                            </div>
                                            <p className="text-sm text-slate-500 m-0 mb-4">{camp.description}</p>
                                            <div className="mb-3">
                                                <div className="flex justify-between text-xs font-bold text-slate-500 mb-1.5">
                                                    <span>{camp.participants.toLocaleString()} joined</span>
                                                    <span>{pct}%</span>
                                                </div>
                                                <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                                                    <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${pct}%`, background: camp.color }} />
                                                </div>
                                                <div className="text-[10px] text-slate-400 mt-1 font-medium">Goal: {camp.target.toLocaleString()} participants</div>
                                            </div>
                                            <button className="w-full py-2.5 rounded-xl text-sm font-bold text-white border-none cursor-pointer transition-all hover:opacity-90 active:scale-95" style={{ background: camp.color }}>
                                                <Megaphone className="w-4 h-4 inline mr-1.5" /> Join Campaign
                                            </button>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        )}

                        {/* ═══════ PLEDGE ═══════ */}
                        {activeSection === 'pledge' && (
                            <div className="space-y-3">
                                <div className="bg-gradient-to-r from-pink-500 to-rose-500 rounded-2xl p-5 text-white mb-3">
                                    <h3 className="text-lg font-bold m-0 flex items-center gap-2"><Flag className="w-5 h-5" /> Take a Pledge</h3>
                                    <p className="text-sm text-pink-100 m-0 mt-1">Commit to making your city better. Every pledge counts!</p>
                                    <div className="mt-3 text-3xl font-black">{Object.values(takenPledges).filter(Boolean).length}<span className="text-sm font-medium text-pink-200 ml-2">pledges taken by you</span></div>
                                </div>
                                {PLEDGES.map((pledge, pi) => {
                                    const taken = takenPledges[pledge.id];
                                    return (
                                        <motion.div key={pledge.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: pi * 0.05 }}
                                            className={`bg-white rounded-2xl border shadow-sm p-4 sm:p-5 flex items-center gap-4 transition-all ${taken ? 'border-pink-200 bg-pink-50/30' : 'border-slate-200'}`}>
                                            <div className="text-3xl">{pledge.icon}</div>
                                            <div className="flex-1 min-w-0">
                                                <h4 className={`text-sm font-bold m-0 ${taken ? 'text-pink-700' : 'text-slate-800'}`}>{pledge.title}</h4>
                                                <span className="text-[10px] text-slate-400 font-medium">{(pledge.taken + (taken ? 1 : 0)).toLocaleString()} citizens have taken this pledge</span>
                                            </div>
                                            <button onClick={() => togglePledge(pledge.id)}
                                                className={`px-4 py-2 rounded-xl text-xs font-bold border-none cursor-pointer transition-all active:scale-95 shrink-0 ${taken ? 'bg-pink-500 text-white' : 'bg-pink-50 text-pink-600 hover:bg-pink-100'}`}>
                                                {taken ? <><Check className="w-3.5 h-3.5 inline mr-1" /> Pledged</> : 'Take Pledge'}
                                            </button>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        )}

                        {/* ═══════ QUIZ ═══════ */}
                        {activeSection === 'quiz' && (
                            <div>
                                {!quizState.started ? (
                                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">
                                        <div className="w-20 h-20 bg-violet-100 rounded-2xl flex items-center justify-center mx-auto mb-5"><HelpCircle className="w-10 h-10 text-violet-500" /></div>
                                        <h3 className="text-xl font-bold text-slate-800 mb-2">Civic Awareness Quiz</h3>
                                        <p className="text-sm text-slate-500 mb-6 max-w-md mx-auto">Test your knowledge about governance, civic rights, and public services in India.</p>
                                        <div className="flex items-center justify-center gap-6 text-sm text-slate-500 font-medium mb-6">
                                            <span className="flex items-center gap-1.5"><HelpCircle className="w-4 h-4 text-violet-400" /> {QUIZ_QUESTIONS.length} Questions</span>
                                            <span className="flex items-center gap-1.5"><Timer className="w-4 h-4 text-violet-400" /> No time limit</span>
                                            <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-violet-400" /> +10 pts each</span>
                                        </div>
                                        <button onClick={() => setQuizState(prev => ({ ...prev, started: true }))}
                                            className="px-8 py-3 bg-violet-500 text-white font-bold text-base rounded-xl border-none cursor-pointer shadow-md shadow-violet-500/20 hover:bg-violet-600 transition-all active:scale-95">
                                            Start Quiz →
                                        </button>
                                    </div>
                                ) : quizState.finished ? (
                                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 text-center">
                                        <div className="text-6xl mb-4">{quizState.score >= 4 ? '🏆' : quizState.score >= 2 ? '👏' : '📚'}</div>
                                        <h3 className="text-xl font-bold text-slate-800 mb-2">Quiz Complete!</h3>
                                        <p className="text-4xl font-black text-violet-500 mb-2">{quizState.score}/{QUIZ_QUESTIONS.length}</p>
                                        <p className="text-sm text-slate-500 mb-6">
                                            {quizState.score === QUIZ_QUESTIONS.length ? 'Perfect score! You\'re a civic champion! 🎉' : quizState.score >= 3 ? 'Great job! Keep learning about governance.' : 'Keep exploring — every citizen should know their rights!'}
                                        </p>
                                        <div className="flex gap-3 justify-center">
                                            <button onClick={resetQuiz} className="px-6 py-2.5 bg-violet-500 text-white font-bold rounded-xl border-none cursor-pointer transition-all hover:bg-violet-600 active:scale-95">Try Again</button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6">
                                        <div className="flex items-center justify-between mb-5">
                                            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Question {quizState.currentQ + 1} of {QUIZ_QUESTIONS.length}</span>
                                            <span className="px-3 py-1 bg-violet-50 text-violet-600 rounded-full text-xs font-bold">Score: {quizState.score}</span>
                                        </div>
                                        <div className="w-full h-1.5 bg-slate-100 rounded-full mb-6 overflow-hidden">
                                            <div className="h-full bg-violet-500 rounded-full transition-all duration-500" style={{ width: `${((quizState.currentQ + 1) / QUIZ_QUESTIONS.length) * 100}%` }} />
                                        </div>
                                        <h3 className="text-lg font-bold text-slate-800 mb-5">{QUIZ_QUESTIONS[quizState.currentQ].question}</h3>
                                        <div className="space-y-2.5">
                                            {QUIZ_QUESTIONS[quizState.currentQ].options.map((opt, oi) => {
                                                const answered = quizState.answers[quizState.currentQ] !== undefined;
                                                const isCorrect = QUIZ_QUESTIONS[quizState.currentQ].correct === oi;
                                                const isSelected = quizState.answers[quizState.currentQ] === oi;
                                                return (
                                                    <button key={oi} onClick={() => answerQuiz(quizState.currentQ, oi)}
                                                        className={`w-full text-left p-4 rounded-xl border-2 text-sm font-semibold transition-all cursor-pointer ${
                                                            answered
                                                                ? isCorrect ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : isSelected ? 'border-red-400 bg-red-50 text-red-700' : 'border-slate-100 bg-slate-50 text-slate-500'
                                                                : 'border-slate-200 bg-white text-slate-700 hover:border-violet-300 hover:bg-violet-50/30'
                                                        }`}>
                                                        <div className="flex items-center justify-between">
                                                            <span>{opt}</span>
                                                            {answered && isCorrect && <Check className="w-5 h-5 text-emerald-500" />}
                                                            {answered && isSelected && !isCorrect && <X className="w-5 h-5 text-red-500" />}
                                                        </div>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                        {quizState.answers[quizState.currentQ] !== undefined && quizState.currentQ < QUIZ_QUESTIONS.length - 1 && (
                                            <button onClick={nextQuestion} className="mt-5 px-6 py-2.5 bg-violet-500 text-white font-bold rounded-xl border-none cursor-pointer transition-all hover:bg-violet-600 active:scale-95 flex items-center gap-2 mx-auto">
                                                Next Question <ArrowRight className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                )}
                            </div>
                        )}

                        {/* ═══════ PODCAST ═══════ */}
                        {activeSection === 'podcast' && (
                            <div className="space-y-4">
                                <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-5 text-white mb-3">
                                    <h3 className="text-lg font-bold m-0 flex items-center gap-2"><Radio className="w-5 h-5" /> Civic Podcasts</h3>
                                    <p className="text-sm text-orange-100 m-0 mt-1">Listen to discussions about governance, urban planning, and civic engagement</p>
                                </div>
                                {PODCASTS.map((pod, pi) => {
                                    const isPlaying = playingPodcast === pod.id;
                                    return (
                                        <motion.div key={pod.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: pi * 0.06 }}
                                            className={`bg-white rounded-2xl border shadow-sm p-5 transition-all ${isPlaying ? 'border-orange-300 shadow-md' : 'border-slate-200'}`}>
                                            <div className="flex items-start gap-4">
                                                <button onClick={() => window.open(pod.link !== '#' ? pod.link : '#', '_blank')}
                                                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 border-none cursor-pointer transition-all active:scale-90 bg-orange-100 text-orange-500 hover:bg-orange-200`}>
                                                    <Play className="w-6 h-6 ml-0.5" />
                                                </button>
                                                <div className="flex-1 min-w-0">
                                                    <a href={pod.link !== '#' ? pod.link : '#'} target={pod.link !== '#' ? "_blank" : "_self"} rel="noopener noreferrer" className="block text-sm font-bold text-slate-800 m-0 mb-1 hover:text-orange-500 hover:underline decoration-orange-500 underline-offset-2 transition-colors">
                                                        {pod.title} <ExternalLink className="w-3 h-3 inline pb-0.5" />
                                                    </a>
                                                    <p className="text-xs text-slate-500 m-0 mb-2">{pod.description}</p>
                                                    <div className="flex items-center gap-3 text-[10px] text-slate-400 font-medium">
                                                        <span className="flex items-center gap-1"><Mic className="w-3 h-3" /> {pod.host}</span>
                                                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {pod.duration}</span>
                                                        <span className="flex items-center gap-1"><Volume2 className="w-3 h-3" /> {pod.plays.toLocaleString()} plays</span>
                                                        <span>{pod.date}</span>
                                                    </div>
                                                    {isPlaying && (
                                                        <div className="mt-3 flex items-center gap-2">
                                                            <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                                                <motion.div className="h-full bg-orange-500 rounded-full" initial={{ width: '0%' }} animate={{ width: '35%' }} transition={{ duration: 2 }} />
                                                            </div>
                                                            <span className="text-[10px] text-orange-500 font-bold">Playing...</span>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </motion.div>
                                    );
                                })}
                            </div>
                        )}

                        {/* ═══════ TRENDING ═══════ */}
                        {activeSection === 'trending' && (
                            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                                <div className="p-4 sm:p-5 border-b border-slate-100 bg-gradient-to-r from-cyan-50 to-white flex items-center gap-2">
                                    <Flame className="w-5 h-5 text-orange-500" />
                                    <h3 className="text-base font-bold text-slate-800 m-0">Trending in Your City</h3>
                                    <span className="ml-auto px-2 py-0.5 rounded-full bg-orange-100 text-orange-600 text-[10px] font-bold">LIVE</span>
                                </div>
                                <div className="divide-y divide-slate-100">
                                    {TRENDING_TOPICS.map((topic, i) => (
                                        <div key={topic.id} className="p-4 sm:p-5 hover:bg-slate-50/50 transition-colors">
                                            <div className="flex items-start gap-3">
                                                <button onClick={() => toggleTopicUpvote(topic.id)}
                                                    className={`flex flex-col items-center gap-0.5 px-2 py-1.5 rounded-lg border cursor-pointer transition-all shrink-0 ${likedTopics[topic.id] ? 'bg-violet-50 border-violet-200 text-violet-600' : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-violet-50 hover:border-violet-200'}`}>
                                                    <ChevronUp className="w-4 h-4" />
                                                    <span className="text-xs font-black">{topic.upvotes + (likedTopics[topic.id] ? 1 : 0)}</span>
                                                </button>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        {topic.hot && <span className="px-1.5 py-0.5 rounded bg-red-50 text-red-500 text-[9px] font-black uppercase flex items-center gap-0.5"><Zap className="w-2.5 h-2.5" /> HOT</span>}
                                                        <span className="text-[10px] text-slate-400 font-medium flex items-center gap-0.5"><Clock className="w-2.5 h-2.5" /> {topic.time}</span>
                                                    </div>
                                                    <h4 className="text-sm font-semibold text-slate-800 m-0 leading-snug">{topic.title}</h4>
                                                    <span className="text-xs text-slate-400 font-medium flex items-center gap-1 mt-1.5"><MessageCircle className="w-3 h-3" /> {topic.comments} comments</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        </motion.div>
                    </AnimatePresence>
                </div>
            </section>
        </PageTransition>
    );
}
