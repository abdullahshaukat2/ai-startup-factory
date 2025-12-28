'use client';

import { useState } from 'react';
import { Loader2, Download, ExternalLink, X } from 'lucide-react';

interface MockupPreviewProps {
    html: string;
}

export default function MockupPreview({ html }: MockupPreviewProps) {
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);

    // Inject Tailwind CDN for the preview since we can't easily bundle it in the iframe blob
    const fullHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body class="bg-gray-100 min-h-screen flex items-center justify-center p-4">
        ${html}
      </body>
    </html>
  `;

    const handleDownload = () => {
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'ui-mockup.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-4">
            <div className="flex justify-end gap-3">
                <button
                    onClick={handleDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                >
                    <Download className="w-4 h-4" />
                    Download HTML
                </button>
                <button
                    onClick={() => setShowModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                    <ExternalLink className="w-4 h-4" />
                    Open in Lovable
                </button>
            </div>

            <div className="w-full h-[600px] border border-gray-200 rounded-xl overflow-hidden bg-white relative">
                <iframe
                    srcDoc={fullHtml}
                    className="w-full h-full"
                    onLoad={() => setLoading(false)}
                    title="UI Mockup"
                    sandbox="allow-scripts" // Needed for Tailwind CDN
                />
                {loading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-gray-50">
                        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
                    </div>
                )}
            </div>

            {/* Instructions Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                    <div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6 relative animate-in fade-in zoom-in duration-200">
                        <button
                            onClick={() => setShowModal(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <h3 className="text-xl font-bold text-gray-900 mb-4">How to edit in Lovable</h3>

                        <ol className="space-y-4 mb-6">
                            <li className="flex gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">1</div>
                                <p className="text-gray-600">Download the HTML file using the button above.</p>
                            </li>
                            <li className="flex gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">2</div>
                                <p className="text-gray-600">Go to <a href="https://lovable.dev" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-medium">Lovable.dev</a> and sign in.</p>
                            </li>
                            <li className="flex gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">3</div>
                                <p className="text-gray-600">Drag & drop the HTML file into the Lovable editor.</p>
                            </li>
                            <li className="flex gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">4</div>
                                <p className="text-gray-600">Click <strong>Generate UI</strong> to turn it into a polished app.</p>
                            </li>
                        </ol>

                        <div className="flex justify-end">
                            <button
                                onClick={() => setShowModal(false)}
                                className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                            >
                                Got it
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
