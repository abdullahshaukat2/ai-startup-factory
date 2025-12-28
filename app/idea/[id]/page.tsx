'use client';

import { use, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Download, TrendingUp, Users, DollarSign, FileCode, ExternalLink } from 'lucide-react';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';
import Diagram from '@/components/Diagram';
import MockupPreview from '@/components/MockupPreview';
import { Artifacts } from '@/lib/schemas';

export default function IdeaPage({ params }: { params: Promise<{ id: string }> }) {
    const resolvedParams = use(params);
    const [artifacts, setArtifacts] = useState<Artifacts | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const stored = sessionStorage.getItem(`idea-${resolvedParams.id}`);
        if (stored) {
            try {
                setArtifacts(JSON.parse(stored));
            } catch (e) {
                console.error('Failed to parse stored artifacts:', e);
            }
        }
        setLoading(false);
    }, [resolvedParams.id]);

    if (loading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-600 border-t-transparent mx-auto mb-4"></div>
                    <p className="text-gray-600 font-medium">Loading artifacts...</p>
                </div>
            </div>
        );
    }

    if (!artifacts) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
                <div className="text-center max-w-md">
                    <div className="text-6xl mb-6">📭</div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-3">Artifacts Not Found</h1>
                    <p className="text-gray-600 mb-6">The artifacts may have expired or been cleared.</p>
                    <button
                        onClick={() => router.push('/')}
                        className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors shadow-lg"
                    >
                        Generate New Idea
                    </button>
                </div>
            </div>
        );
    }

    function Section({ title, children }: { title: string; children: React.ReactNode }) {
        return (
            <section>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">{title}</h2>
                {children}
            </section>
        );
    }

    function MetricCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
        return (
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-3 mb-3">
                    {icon}
                    <span className="text-sm text-gray-600">{label}</span>
                </div>
                <div className="text-3xl font-bold text-blue-600">{value}</div>
            </div>
        );
    }

    const handleDownloadPDF = async () => {
        const element = document.getElementById('page-root');
        if (!element) return;

        try {
            const dataUrl = await toPng(element, { cacheBust: true });

            const pdf = new jsPDF({
                orientation: 'landscape',
                unit: 'px',
                format: [element.scrollWidth, element.scrollHeight],
            });

            pdf.addImage(dataUrl, 'PNG', 0, 0, element.scrollWidth, element.scrollHeight);
            pdf.save(`${artifacts?.title || 'startup-idea'}.pdf`);
        } catch (error) {
            console.error('Error generating PDF:', error);
        }
    };

    const handleDownloadHTML = () => {
        if (!artifacts) return;
        const htmlContent = document.documentElement.outerHTML;
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${artifacts?.title || 'startup-idea'}.html`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div id="page-root" className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
            {/* Header */}
            <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => router.push('/')}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <ArrowLeft className="w-5 h-5 text-gray-600" />
                            </button>
                            <div>
                                <h1 className="text-2xl font-bold text-gray-900">{artifacts?.title}</h1>
                                <p className="text-sm text-gray-500">Generated by Gemini AI</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            {artifacts?.notionPageId && (
                                <a
                                    href={`https://notion.so/${artifacts.notionPageId.replace(/-/g, '')}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
                                >
                                    <ExternalLink className="w-4 h-4" />
                                    Notion
                                </a>
                            )}
                            <button
                                onClick={handleDownloadHTML}
                                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors flex items-center gap-2"
                            >
                                <FileCode className="w-4 h-4" />
                                HTML
                            </button>
                            <button
                                onClick={handleDownloadPDF}
                                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
                            >
                                <Download className="w-4 h-4" />
                                PDF
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-6 py-12 space-y-12">
                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <MetricCard
                        icon={<TrendingUp className="w-6 h-6 text-blue-600" />}
                        label="Total Addressable Market"
                        value={`$${((artifacts?.marketResearch?.TAM_usd || 0) / 1e9).toFixed(1)}B`}
                    />
                    <MetricCard
                        icon={<Users className="w-6 h-6 text-blue-600" />}
                        label="Target Personas"
                        value={(artifacts?.targetAudience?.length || 0).toString()}
                    />
                    <MetricCard
                        icon={<DollarSign className="w-6 h-6 text-blue-600" />}
                        label="Investment Ask"
                        value={`$${((artifacts?.investmentAsk?.amount_usd || 0) / 1000).toFixed(0)}K`}
                    />
                </div>

                {/* Executive Summary */}
                <Section title="Executive Summary">
                    <p className="text-lg text-gray-700 leading-relaxed">{artifacts?.summary}</p>
                </Section>

                {/* Pitch Deck */}
                <Section title="Pitch Deck">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {artifacts?.pitchDeck?.map((slide, i) => (
                            <div key={i} className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-xl font-bold text-gray-900">{slide.title}</h3>
                                    <span className="text-sm text-gray-500">Slide {i + 1}</span>
                                </div>
                                <div className="text-gray-600" dangerouslySetInnerHTML={{ __html: slide.content_html }} />
                            </div>
                        ))}
                    </div>
                </Section>

                {/* System Architecture */}
                <Section title="System Architecture">
                    <div className="bg-white rounded-xl p-6 border border-gray-200">
                        {artifacts?.systemArchitecture && (
                            <Diagram
                                initialNodes={artifacts.systemArchitecture.nodes.map(n => ({
                                    ...n,
                                    position: { x: Math.random() * 400, y: Math.random() * 300 },
                                    data: { label: n.label }
                                }))}
                                initialEdges={artifacts.systemArchitecture.edges.map(e => ({ ...e, id: e.id || Math.random().toString() }))}
                            />
                        )}
                    </div>
                </Section>

                {/* Database Schema */}
                <Section title="Database Schema">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {artifacts?.databaseSchema?.tables?.map((table, i) => (
                            <div key={i} className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
                                <div className="bg-gray-50 px-4 py-3 border-b border-gray-200 font-semibold text-gray-700 flex items-center gap-2">
                                    <span className="text-blue-500">📄</span>
                                    {table.name}
                                </div>
                                <div className="p-4 space-y-2">
                                    {table.fields.map((field, j) => (
                                        <div key={j} className="flex items-center justify-between text-sm">
                                            <span className="font-medium text-gray-900">{field.name}</span>
                                            <span className="text-gray-500 font-mono text-xs bg-gray-100 px-2 py-1 rounded">{field.type}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* UI Mockup */}
                <Section title="UI Mockup">
                    <div className="bg-white rounded-xl p-6 border border-gray-200">
                        {artifacts?.uiMockup && <MockupPreview html={artifacts.uiMockup.html} />}
                    </div>
                </Section>

                {/* Market Value Analysis */}
                <Section title="Market Value & Uniqueness">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white rounded-xl p-6 border border-gray-200">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Market Size</h3>
                            <div className="space-y-4">
                                <div>
                                    <div className="text-sm font-semibold text-gray-500">TAM (Total Addressable Market)</div>
                                    <p className="text-gray-700">{artifacts?.marketValueAnalysis?.TAM || 'N/A'}</p>
                                </div>
                                <div>
                                    <div className="text-sm font-semibold text-gray-500">SAM (Serviceable Available Market)</div>
                                    <p className="text-gray-700">{artifacts?.marketValueAnalysis?.SAM || 'N/A'}</p>
                                </div>
                                <div>
                                    <div className="text-sm font-semibold text-gray-500">SOM (Serviceable Obtainable Market)</div>
                                    <p className="text-gray-700">{artifacts?.marketValueAnalysis?.SOM || 'N/A'}</p>
                                </div>
                            </div>
                        </div>
                        <div className="bg-white rounded-xl p-6 border border-gray-200">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Competitive Edge</h3>
                            <div className="space-y-4">
                                <div>
                                    <div className="text-sm font-semibold text-gray-500">Uniqueness (USP)</div>
                                    <p className="text-gray-700">{artifacts?.marketValueAnalysis?.uniqueness || artifacts?.uniqueness}</p>
                                </div>
                                <div>
                                    <div className="text-sm font-semibold text-gray-500">Barrier to Entry</div>
                                    <p className="text-gray-700">{artifacts?.marketValueAnalysis?.barrierToEntry || 'N/A'}</p>
                                </div>
                                {artifacts?.marketValueAnalysis?.phillyConnection && (
                                    <div>
                                        <div className="text-sm font-semibold text-gray-500">Philly Enterprise Connection</div>
                                        <p className="text-gray-700">{artifacts.marketValueAnalysis.phillyConnection}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </Section>

                {/* Target Audience */}
                <Section title="Target Audience">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {artifacts?.targetAudience?.map((persona, i) => (
                            <div key={i} className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow">
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl">
                                        👤
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-gray-900 text-lg">{persona.personaName}</h3>
                                        <p className="text-sm text-gray-500">{persona.ageRange} • {persona.jobs.join(', ')}</p>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div>
                                        <div className="text-xs font-semibold text-red-500 uppercase tracking-wider mb-2">Pain Points</div>
                                        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                            {persona.pains.map((pain, j) => (
                                                <li key={j}>{pain}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div>
                                        <div className="text-xs font-semibold text-green-500 uppercase tracking-wider mb-2">Solutions</div>
                                        <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                                            {persona.solutions.map((sol, j) => (
                                                <li key={j}>{sol}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                {/* Risk & Investment */}
                <Section title="Risk & Investment">
                    <div className="space-y-6">
                        <div className="bg-white rounded-xl p-6 border border-gray-200">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Risk Analysis</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-2">Business Risks</h4>
                                    <ul className="space-y-3">
                                        {artifacts?.riskInvestment?.businessRisks?.map((risk, i) => (
                                            <li key={i} className="bg-red-50 p-3 rounded-lg">
                                                <div className="font-medium text-red-900">{risk.category}</div>
                                                <div className="text-sm text-red-700 mt-1">Mitigation: {risk.mitigation || 'N/A'}</div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="font-semibold text-gray-900 mb-2">Technical Risks</h4>
                                    <ul className="space-y-3">
                                        {artifacts?.riskInvestment?.technicalRisks?.map((risk, i) => (
                                            <li key={i} className="bg-orange-50 p-3 rounded-lg">
                                                <div className="font-medium text-orange-900">{risk.category}</div>
                                                <div className="text-sm text-orange-700 mt-1">Mitigation: {risk.mitigation || 'N/A'}</div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-white rounded-xl p-6 border border-gray-200">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Next Milestones</h3>
                                <div className="space-y-4">
                                    {artifacts?.riskInvestment?.milestones?.map((m, i) => (
                                        <div key={i} className="flex items-center gap-4">
                                            <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                                                {i + 1}
                                            </div>
                                            <div>
                                                <div className="font-medium text-gray-900">{m.milestone}</div>
                                                <div className="text-sm text-gray-500">{m.timeline}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="bg-white rounded-xl p-6 border border-gray-200">
                                <h3 className="text-xl font-bold text-gray-900 mb-4">Go-To-Market Strategy</h3>
                                <p className="text-gray-700 leading-relaxed">{artifacts?.riskInvestment?.gtmChannel || 'N/A'}</p>
                            </div>
                        </div>
                    </div>
                </Section>

                {/* Competitors */}
                <Section title="Competitors">
                    <div className="bg-white rounded-xl p-6 border border-gray-200">
                        <div className="space-y-4">
                            {artifacts?.competitors?.map((comp, i) => (
                                <div key={i} className="flex items-start justify-between pb-4 border-b border-gray-100 last:border-0">
                                    <div>
                                        <div className="font-semibold text-gray-900">{comp.name}</div>
                                        <div className="text-sm text-red-600 mt-1">⚠️ {comp.weakness}</div>
                                    </div>
                                    <div className="text-sm text-green-600">✓ {comp.strength}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Section>
            </main>
        </div>
    );
}
