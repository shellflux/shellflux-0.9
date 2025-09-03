import React, { useState, useEffect, useRef } from 'react';
import { initializeApp } from 'firebase/app';
import { getAuth, signInAnonymously, onAuthStateChanged, signInWithCustomToken, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';

// --- Ícones SVG ---
const IconGenerate = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 1-6.32 18.03"/><path d="M12 2a10 10 0 0 0-6.32 18.03"/><path d="M12 2v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="M2 12h2"/><path d="m4.93 19.07 1.41-1.41"/><path d="M12 22v-2"/><path d="m19.07 19.07-1.41-1.41"/><path d="M22 12h-2"/><path d="m19.07 4.93-1.41 1.41"/><circle cx="12" cy="12" r="4"/></svg>;
const IconEdit = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>;
const IconUpload = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>;
const IconDownload = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>;
const IconX = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const IconGoogle = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><path fill="#4285F4" d="M21.35 11.1h-9.1v3.4h5.2c-.2 1.1-.9 2.1-2.1 2.8v2.3h2.9c1.7-1.6 2.7-4 2.7-6.7c0-.6-.1-1.2-.2-1.8z"/><path fill="#34A853" d="M12.25 22c2.4 0 4.5-.8 6-2.2l-2.9-2.3c-.8.5-1.8.9-3.1.9c-2.4 0-4.4-1.6-5.1-3.8H4.15v2.4C5.65 19.9 8.65 22 12.25 22z"/><path fill="#FBBC05" d="M7.15 14.1c-.2-.6-.2-1.2-.2-1.8s0-1.2.2-1.8V8.1H4.15c-.9 1.8-1.4 3.9-1.4 6.1s.5 4.3 1.4 6.1l3-2.4z"/><path fill="#EA4335" d="M12.25 6.2c1.3 0 2.5.5 3.4 1.4l2.6-2.6C16.75 3 14.65 2 12.25 2C8.65 2 5.65 4.1 4.15 7.1l3 2.4c.7-2.2 2.7-3.8 5.1-3.8z"/></svg>;
const IconBrush = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.06 11.9 3 18v3h3l6.94-6.94a2.12 2.12 0 0 0 0-3Z"/><path d="m14.5 6.5 3 3"/><path d="M13.5 12.5 18 8l-3-3-4.5 4.5"/><path d="M3 21h18"/></svg>;
const IconMove = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.5 14.5a2.5 2.5 0 0 0-3.5-3.5L13 16V4a2 2 0 0 0-4 0v12L4 11a2 2 0 0 0-2 2 2 2 0 0 0 2 2h1.5a2.5 2.5 0 0 1 2.5 2.5V20a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-3.5a2.5 2.5 0 0 1 2.5-2.5H22a2 2 0 0 0 2-2c0-1.1-.9-2-2-2h-3.5Z"/></svg>;
const IconBack = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>;
const IconEraser = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m7 21-4.3-4.3c-1-1-1-2.5 0-3.4l9.6-9.6c1-1 2.5-1 3.4 0l5.6 5.6c1 1 1 2.5 0 3.4L13 21H7Z"/><path d="M22 11.5 12.5 2"/></svg>;
const IconSparkles = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9a9 9 0 1 1-9-9Z"/></svg>;
const IconSelection = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h4"/><path d="M21 3h-4"/><path d="M21 21h-4"/><path d="M3 21h4"/><path d="M3 12H21"/><path d="M12 3V21"/></svg>;
const IconRectangle = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/></svg>;
const IconEllipse = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/></svg>;
const IconPolygon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l7 7-4 11H9L5 9l7-7z"/></svg>;
const IconLasso = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M13.25 2.82a3.5 3.5 0 0 0-4.5 0L2 10.5V11h.5a2.5 2.5 0 0 1 2.5 2.5v1a2.5 2.5 0 0 1-2.5 2.5H2v.5L8.75 21.18a3.5 3.5 0 0 0 4.5 0L22 13.5v-3L13.25 2.82z"/></svg>;
const IconClear = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>;
const IconZoom = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>;
const SpinnerIcon = () => <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>;


// --- Componente de Edição com Canvas (Inpainting/Outpainting) ---
const CanvasEditor = ({ imageSrc, onSubmit, onCancel, history, onSelectHistory, onDeleteHistory, onDownload, activeHistoryIndex }) => {
    const containerRef = useRef(null);
    const imageRef = useRef(null);
    const maskCanvasRef = useRef(null); 
    const previewCanvasRef = useRef(null); 
    
    const [isInteracting, setIsInteracting] = useState(false);
    const [cursorPosition, setCursorPosition] = useState({ x: -100, y: -100 });
    const [isMouseOver, setIsMouseOver] = useState(false);
    
    const [tool, setTool] = useState('brush'); 
    const [selectionShape, setSelectionShape] = useState('rectangle'); 
    const [polygonPoints, setPolygonPoints] = useState([]);
    const [selectionStart, setSelectionStart] = useState(null);

    const [brushSize, setBrushSize] = useState(40);
    const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
    
    const animationFrameId = useRef();
    const dashOffset = useRef(0);
    const lastCoords = useRef({x: 0, y: 0});
    const panStart = useRef(null);

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Delete' && activeHistoryIndex > 0) {
                onDeleteHistory(activeHistoryIndex);
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
            if(animationFrameId.current) cancelAnimationFrame(animationFrameId.current);
        }
    }, [activeHistoryIndex, onDeleteHistory]);

    useEffect(() => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.src = imageSrc;
        img.onload = () => {
            if (imageRef.current) {
                imageRef.current.src = imageSrc;
                setView({ scale: 1, x: 0, y: 0 });
                setupCanvas();
            }
        };
    }, [imageSrc]);
    
    const setupCanvas = () => {
        const img = imageRef.current;
        const maskCanvas = maskCanvasRef.current;
        const previewCanvas = previewCanvasRef.current;
        if (img && maskCanvas && previewCanvas && img.naturalWidth > 0) {
            [maskCanvas, previewCanvas].forEach(canvas => {
                canvas.width = img.naturalWidth;
                canvas.height = img.naturalHeight;
            });
            const ctx = maskCanvas.getContext('2d');
            ctx.clearRect(0, 0, maskCanvas.width, maskCanvas.height);
        }
    };

    const getCoords = (e) => {
        const container = containerRef.current;
        if (!container) return { x: 0, y: 0 };
        const rect = container.getBoundingClientRect();
        const clientX = e.touches?.[0]?.clientX || e.clientX;
        const clientY = e.touches?.[0]?.clientY || e.clientY;
        const mouseX = clientX - rect.left;
        const mouseY = clientY - rect.top;
        const canvasX = (mouseX - view.x) / view.scale;
        const canvasY = (mouseY - view.y) / view.scale;
        return { x: canvasX, y: canvasY };
    };
    
    const drawMarchingAnts = (drawPath) => {
        const previewCtx = previewCanvasRef.current.getContext('2d');
        previewCtx.clearRect(0, 0, previewCtx.canvas.width, previewCtx.canvas.height);
        
        previewCtx.save();
        previewCtx.lineWidth = 1 / view.scale;
        previewCtx.strokeStyle = 'black';
        previewCtx.setLineDash([4 / view.scale, 4 / view.scale]);
        previewCtx.lineDashOffset = dashOffset.current;
        previewCtx.beginPath();
        drawPath(previewCtx);
        previewCtx.stroke();
        
        previewCtx.strokeStyle = 'white';
        previewCtx.lineDashOffset = (dashOffset.current + 4 / view.scale);
        previewCtx.beginPath();
        drawPath(previewCtx);
        previewCtx.stroke();
        
        previewCtx.restore();
    }
    
    const animateMarchingAnts = () => {
        dashOffset.current = (dashOffset.current - 0.5);
         if (isInteracting && tool === 'selection' && selectionStart) {
            drawMarchingAnts(ctx => {
                if (selectionShape === 'rectangle') {
                    ctx.rect(selectionStart.x, selectionStart.y, lastCoords.current.x - selectionStart.x, lastCoords.current.y - selectionStart.y);
                } else if (selectionShape === 'ellipse') {
                    const radiusX = Math.abs((lastCoords.current.x - selectionStart.x) / 2);
                    const radiusY = Math.abs((lastCoords.current.y - selectionStart.y) / 2);
                    const centerX = selectionStart.x + (lastCoords.current.x - selectionStart.x) / 2;
                    const centerY = selectionStart.y + (lastCoords.current.y - selectionStart.y) / 2;
                    ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, 2 * Math.PI);
                }
            });
         }
        animationFrameId.current = requestAnimationFrame(animateMarchingAnts);
    };

    useEffect(() => {
        animationFrameId.current = requestAnimationFrame(animateMarchingAnts);
        return () => cancelAnimationFrame(animationFrameId.current);
    }, [isInteracting, tool, selectionStart, selectionShape]);


    const commitSelectionToMask = (shapeDrawer) => {
        const maskCtx = maskCanvasRef.current.getContext('2d');
        maskCtx.fillStyle = 'white';
        maskCtx.beginPath();
        shapeDrawer(maskCtx);
        maskCtx.fill();
    };

    const handleMouseDown = (e) => {
        setIsInteracting(true);
        const coords = getCoords(e);
        if (tool === 'move') {
            panStart.current = { x: e.clientX - view.x, y: e.clientY - view.y };
        } else if (tool === 'brush' || (tool === 'selection' && selectionShape === 'lasso')) {
            const maskCtx = maskCanvasRef.current.getContext('2d');
            maskCtx.globalCompositeOperation = 'source-over';
            maskCtx.strokeStyle = 'white';
            maskCtx.lineWidth = brushSize / view.scale;
            maskCtx.lineCap = 'round';
            maskCtx.lineJoin = 'round';
            maskCtx.beginPath();
            maskCtx.moveTo(coords.x, coords.y);
        } else if (tool === 'eraser') {
            const maskCtx = maskCanvasRef.current.getContext('2d');
            maskCtx.globalCompositeOperation = 'destination-out';
            maskCtx.lineWidth = brushSize / view.scale;
            maskCtx.lineCap = 'round';
            maskCtx.lineJoin = 'round';
            maskCtx.beginPath();
            maskCtx.moveTo(coords.x, coords.y);
        } else if (tool === 'selection') {
            if (selectionShape === 'polygon') {
                setPolygonPoints([...polygonPoints, coords]);
            } else {
                setSelectionStart(coords);
                lastCoords.current = coords;
            }
        }
    };

    const handleMouseMove = (e) => {
        const container = containerRef.current;
        if (container) {
            const rect = container.getBoundingClientRect();
            setCursorPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
        }
        if (!isInteracting) return;
        
        const coords = getCoords(e);
        lastCoords.current = coords;

        if (tool === 'move' && panStart.current) {
            setView({ scale: view.scale, x: e.clientX - panStart.current.x, y: e.clientY - panStart.current.y });
        } else if (tool === 'brush' || tool === 'eraser' || (tool === 'selection' && selectionShape === 'lasso')) {
            const maskCtx = maskCanvasRef.current.getContext('2d');
            maskCtx.lineTo(coords.x, coords.y);
            maskCtx.stroke();
        } 
    };
    
    const handleMouseUp = (e) => {
        if (!isInteracting) return;
        setIsInteracting(false);

        const coords = getCoords(e);
        if (tool === 'brush' || tool === 'eraser' || (tool === 'selection' && selectionShape === 'lasso')) {
            const maskCtx = maskCanvasRef.current.getContext('2d');
            maskCtx.closePath();
            if(tool === 'selection' && selectionShape === 'lasso') {
                maskCtx.fillStyle = 'white';
                maskCtx.fill();
            }
        } else if (tool === 'selection' && selectionStart) {
            previewCanvasRef.current.getContext('2d').clearRect(0,0,previewCanvasRef.current.width, previewCanvasRef.current.height);
            if (selectionShape === 'rectangle') {
                commitSelectionToMask(ctx => ctx.rect(selectionStart.x, selectionStart.y, coords.x - selectionStart.x, coords.y - selectionStart.y));
            } else if (selectionShape === 'ellipse') {
                const radiusX = Math.abs((coords.x - selectionStart.x) / 2);
                const radiusY = Math.abs((coords.y - selectionStart.y) / 2);
                const centerX = selectionStart.x + (coords.x - selectionStart.x) / 2;
                const centerY = selectionStart.y + (coords.y - selectionStart.y) / 2;
                commitSelectionToMask(ctx => ctx.ellipse(centerX, centerY, radiusX, radiusY, 0, 0, 2 * Math.PI));
            }
        }
        
        setSelectionStart(null);
        panStart.current = null;
    };
    
    const handleDoubleClick = () => {
        if (tool === 'selection' && selectionShape === 'polygon' && polygonPoints.length > 1) {
            previewCanvasRef.current.getContext('2d').clearRect(0,0,previewCanvasRef.current.width, previewCanvasRef.current.height);
            commitSelectionToMask(ctx => {
                const firstPoint = polygonPoints[0];
                ctx.moveTo(firstPoint.x, firstPoint.y);
                polygonPoints.slice(1).forEach(p => ctx.lineTo(p.x, p.y));
                ctx.closePath();
            });
            setPolygonPoints([]);
        }
    };

    const handleToolChange = (newTool) => {
        setTool(newTool);
        setPolygonPoints([]);
        const previewCtx = previewCanvasRef.current?.getContext('2d');
        if (previewCtx) previewCtx.clearRect(0, 0, previewCtx.canvas.width, previewCtx.canvas.height);
    };

    const handleClearMask = () => {
        maskCanvasRef.current.getContext('2d').clearRect(0, 0, maskCanvasRef.current.width, maskCanvasRef.current.height);
        previewCanvasRef.current.getContext('2d').clearRect(0, 0, previewCanvasRef.current.width, previewCanvasRef.current.height);
        setPolygonPoints([]);
    };

    const handleConfirmAndSubmit = () => {
        const maskCanvas = maskCanvasRef.current;
        const finalMask = document.createElement('canvas');
        finalMask.width = maskCanvas.width;
        finalMask.height = maskCanvas.height;
        const finalCtx = finalMask.getContext('2d');

        finalCtx.fillStyle = 'black';
        finalCtx.fillRect(0, 0, finalMask.width, finalMask.height);
        finalCtx.drawImage(maskCanvas, 0, 0);
        
        onSubmit(finalMask.toDataURL('image/png'));
    };
    
    const getCursorStyle = () => {
        if (!isMouseOver) return 'default';
        if (tool === 'brush' || tool === 'eraser') return 'none';
        if (tool === 'move') return isInteracting ? 'grabbing' : 'grab';
        if (tool === 'selection') return 'crosshair';
        return 'default';
    }
    
    const setZoom = (newScale) => {
        if(!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        setView(prev => {
            const newX = centerX - (centerX - prev.x) * (newScale / prev.scale);
            const newY = centerY - (centerY - prev.y) * (newScale / prev.scale);
            return { scale: newScale, x: newX, y: newY };
        });
    };

    return (
        <div className="flex flex-col items-center gap-4 w-full h-full">
            <div
                ref={containerRef}
                className="relative w-full flex-1 bg-gray-800/50 rounded-lg overflow-hidden border border-gray-700"
                style={{ cursor: getCursorStyle() }}
                onMouseEnter={() => setIsMouseOver(true)}
                onMouseLeave={() => { setIsMouseOver(false); setIsInteracting(false);}}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onDoubleClick={handleDoubleClick}
                onWheel={(e) => { e.preventDefault(); setView(prev => ({...prev, scale: Math.min(Math.max(0.2, prev.scale - e.deltaY * 0.001), 5)}))}}
            >
                <div style={{ transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`, transformOrigin: 'top left' }}>
                    <img ref={imageRef} src={imageSrc} className="absolute top-0 left-0 pointer-events-none" alt="Para editar" onLoad={setupCanvas} />
                    <canvas ref={maskCanvasRef} className="absolute top-0 left-0 opacity-50" />
                    <canvas ref={previewCanvasRef} className="absolute top-0 left-0" />
                </div>
                {isMouseOver && (tool === 'brush' || tool === 'eraser' ) && (
                    <div
                        className="absolute rounded-full border-2 border-white bg-white bg-opacity-30 pointer-events-none transform -translate-x-1/2 -translate-y-1/2"
                        style={{ left: `${cursorPosition.x}px`, top: `${cursorPosition.y}px`, width: `${brushSize}px`, height: `${brushSize}px` }}
                    />
                )}
            </div>
             <div className="flex w-full items-center justify-between gap-4 bg-gray-800 p-2 rounded-lg flex-wrap">
                <div className='flex items-center gap-2'>
                    <button onClick={onCancel} title="Selecionar outra imagem" className="p-2 rounded-md transition-colors hover:bg-gray-700"> <IconBack /> </button>
                    <button onClick={handleClearMask} title="Limpar Seleção" className="p-2 rounded-md transition-colors hover:bg-gray-700"> <IconClear /> </button>
                </div>

                <div className='flex items-center gap-2'>
                    <button onClick={() => handleToolChange('brush')} title="Pincel Mágico" className={`p-2 rounded-md transition-colors ${tool === 'brush' ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'}`}> <IconBrush /> </button>
                    <button onClick={() => handleToolChange('eraser')} title="Borracha" className={`p-2 rounded-md transition-colors ${tool === 'eraser' ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'}`}> <IconEraser /> </button>
                    <button onClick={() => handleToolChange('selection')} title="Seleção" className={`p-2 rounded-md transition-colors ${tool === 'selection' ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'}`}> <IconSelection /> </button>
                    <button onClick={() => handleToolChange('move')} title="Mover" className={`p-2 rounded-md transition-colors ${tool === 'move' ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'}`}> <IconMove /> </button>
                    <button onClick={() => handleToolChange('zoom')} title="Zoom" className={`p-2 rounded-md transition-colors ${tool === 'zoom' ? 'bg-indigo-600 text-white' : 'hover:bg-gray-700'}`}> <IconZoom /> </button>
                </div>
                {tool === 'selection' ? (
                    <div className="flex items-center gap-2 bg-gray-700 p-1 rounded-md">
                        <button onClick={() => setSelectionShape('rectangle')} title="Seleção Retangular" className={`p-1 rounded-md ${selectionShape === 'rectangle' ? 'bg-indigo-500' : ''}`}><IconRectangle/></button>
                        <button onClick={() => setSelectionShape('ellipse')} title="Seleção Elíptica" className={`p-1 rounded-md ${selectionShape === 'ellipse' ? 'bg-indigo-500' : ''}`}><IconEllipse/></button>
                        <button onClick={() => setSelectionShape('polygon')} title="Seleção Poligonal" className={`p-1 rounded-md ${selectionShape === 'polygon' ? 'bg-indigo-500' : ''}`}><IconPolygon/></button>
                        <button onClick={() => setSelectionShape('lasso')} title="Laço" className={`p-1 rounded-md ${selectionShape === 'lasso' ? 'bg-indigo-500' : ''}`}><IconLasso/></button>
                    </div>
                 ) : (
                     <div className="flex items-center gap-2 w-48">
                         <span className="text-xs text-gray-400 w-16 text-center">{tool === 'zoom' ? 'Zoom' : (tool === 'move' ? '' : 'Tamanho')}</span>
                         {tool === 'zoom' && <input type="range" min="0.2" max="5" step="0.1" value={view.scale} onChange={(e) => setZoom(parseFloat(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500" />}
                         {(tool === 'brush' || tool === 'eraser') && <input type="range" min="5" max="150" value={brushSize} onChange={(e) => setBrushSize(e.target.value)} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-indigo-500" />}
                     </div>
                 )}
            </div>
            <button onClick={handleConfirmAndSubmit} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg transition-colors"> Aplicar Edição </button>
            {history && history.length > 0 && (
                 <div className="w-full bg-gray-800 p-2 rounded-lg mt-2 flex flex-col gap-2">
                     <h4 className="text-xs text-gray-400 px-1">Resultados:</h4>
                     <div className="flex gap-2 overflow-x-auto pb-1">
                         {history.map((historyItem, index) => (
                              <div key={index} className="relative group flex-shrink-0 flex flex-col items-center gap-1">
                                  <img src={historyItem.src} alt={`Resultado ${historyItem.name}`} onClick={() => onSelectHistory(index)} className={`w-20 h-16 object-cover rounded-md cursor-pointer border-2 ${activeHistoryIndex === index ? 'border-indigo-500' : 'border-transparent hover:border-gray-500'}`}/>
                                   <span className={`text-xs ${activeHistoryIndex === index ? 'text-indigo-400' : 'text-gray-400'}`}>{historyItem.name}</span>
                                {index > 0 && (
                                     <button onClick={() => onDeleteHistory(index)} className="absolute top-0 right-0 bg-red-600 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-1/3 -translate-y-1/3">
                                         <IconX width="12" height="12"/>
                                     </button>
                                )}
                              </div>
                         ))}
                     </div>
                     <button onClick={() => onDownload(history[activeHistoryIndex].src)} className="text-sm flex items-center justify-center gap-2 w-full bg-gray-700 hover:bg-gray-600 p-2 rounded-md transition-colors">
                         <IconDownload width="16" height="16"/> Baixar Imagem Selecionada
                     </button>
                 </div>
            )}
        </div>
    );
};


// --- Componente Principal ---
export default function App() {
    // --- Estados ---
    const [mode, setMode] = useState('generate');
    const [prompt, setPrompt] = useState('');
    const [style, setStyle] = useState('');
    const [inputImage, setInputImage] = useState(null);
    const [outputImage, setOutputImage] = useState(null);
    const [isLoading, setIsLoading] = useState(false);
    const [isImprovingPrompt, setIsImprovingPrompt] = useState(false);
    const [error, setError] = useState(null);
    const [taskQueue, setTaskQueue] = useState([]);
    const [isImageLoadedForEditing, setIsImageLoadedForEditing] = useState(false);
    
    const [editHistory, setEditHistory] = useState([]); 
    const [activeEditIndex, setActiveEditIndex] = useState(0);
    const [editCounter, setEditCounter] = useState(1);
    const [editStrength, setEditStrength] = useState(100);
    const [isSeamless, setIsSeamless] = useState(true);
    const [useAutoContext, setUseAutoContext] = useState(true);
    
    const [descriptionImage, setDescriptionImage] = useState(null);
    const [isGeneratingDescription, setIsGeneratingDescription] = useState(false);

    const [auth, setAuth] = useState(null);
    const [user, setUser] = useState(null);
    const [isAuthLoading, setIsAuthLoading] = useState(true);
    const [userApiKey, setUserApiKey] = useState(() => localStorage.getItem('userApiKey') || '');
    
    const taskControllers = useRef({});

    useEffect(() => {
        return () => {
            Object.values(taskControllers.current).forEach(controller => controller.abort());
        };
    }, []);

    useEffect(() => {
        const firebaseConfig = JSON.parse(typeof __firebase_config !== 'undefined' ? __firebase_config : '{}');
        
        if (Object.keys(firebaseConfig).length === 0) {
            console.error("Firebase config is missing.");
            return;
        }

        const app = initializeApp(firebaseConfig);
        const authInstance = getAuth(app);
        setAuth(authInstance);

        const unsubscribe = onAuthStateChanged(authInstance, async (firebaseUser) => {
            if (firebaseUser) {
                await firebaseUser.reload();
                setUser(authInstance.currentUser);
            } else {
                try {
                    const authToken = typeof __initial_auth_token !== 'undefined' ? __initial_auth_token : null;
                    if (authToken) {
                        await signInWithCustomToken(authInstance, authToken);
                    } else {
                        await signInAnonymously(authInstance);
                    }
                    setUser(authInstance.currentUser);
                } catch (e) {
                    console.error("Authentication Error:", e);
                    setError("Falha na autenticação.");
                }
            }
            setIsAuthLoading(false);
        });

        return () => unsubscribe();
        
    }, []);
    
    // --- Funções Auxiliares ---
    const composeImages = (baseSrc, patchSrc) => {
        return new Promise((resolve, reject) => {
            const baseImage = new Image();
            baseImage.crossOrigin = "anonymous";
            const patchImage = new Image();
            patchImage.crossOrigin = "anonymous";
            
            let loadedCount = 0;
            const onBothLoaded = () => {
                loadedCount++;
                if (loadedCount === 2) {
                    const canvas = document.createElement('canvas');
                    canvas.width = baseImage.naturalWidth;
                    canvas.height = baseImage.naturalHeight;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(baseImage, 0, 0);
                    ctx.drawImage(patchImage, 0, 0);
                    resolve(canvas.toDataURL('image/png'));
                }
            };
            
            baseImage.onload = onBothLoaded;
            patchImage.onload = onBothLoaded;
            baseImage.onerror = reject;
            patchImage.onerror = reject;
            
            baseImage.src = baseSrc;
            patchImage.src = patchSrc;
        });
    };
    
    const handleApiError = (error) => {
        console.error("API Error:", error);
        if (error.response && error.response.status === 429 && auth.currentUser?.isAnonymous) {
            setError("Você atingiu o limite de uso gratuito. Para continuar, faça login com sua conta Google ou aguarde um momento.");
        } else if (error.message.includes("API key not valid")) {
            setError("Chave de API inválida. Verifique sua chave e tente novamente.");
        }
        else {
            setError(error.message || "Ocorreu um erro desconhecido na API.");
        }
    }


    // --- Chamadas de API Gemini ---
    const callTextApi = async (userQuery, systemInstruction) => {
        const apiKey = userApiKey || "";
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

        const payload = {
            contents: [{ parts: [{ text: userQuery }] }],
            systemInstruction: { parts: [{ text: systemInstruction }] },
        };

        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorBody = await response.json();
            const err = new Error(`API Error: ${response.status} - ${errorBody.error.message}`);
            err.response = response;
            throw err;
        }

        const result = await response.json();
        const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) throw new Error("A API não retornou um texto válido.");
        return text;
    };
    
    const callImageUnderstandingApi = async (userQuery, imageBase64) => {
        const apiKey = userApiKey || "";
        const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`;

        const payload = {
            contents: [{
                parts: [
                    { text: userQuery },
                    { inlineData: { mimeType: 'image/png', data: imageBase64.split(',')[1] } }
                ]
            }],
        };
        
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            const errorBody = await response.json();
            const err = new Error(`API Error: ${response.status} - ${errorBody.error.message}`);
            err.response = response;
            throw err;
        }

        const result = await response.json();
        const text = result.candidates?.[0]?.content?.parts?.[0]?.text;
        if (!text) throw new Error("A API não retornou uma descrição válida.");
        return text;
    };

    const callImageApi = async (model, payload, signal) => {
        const apiKey = userApiKey || "";
        let apiUrl = '';
        let response;
    
        if (model === 'imagen-3.0-generate-002') {
            apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=${apiKey}`;
            response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal });
        } else if (model === 'gemini-2.5-flash-image-preview') {
            apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image-preview:generateContent?key=${apiKey}`;
            response = await fetch(apiUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal });
        } else {
            throw new Error(`Modelo não suportado: ${model}`);
        }
    
        if (!response.ok) {
            const errorBody = await response.json();
            const err = new Error(`Erro de API: ${response.status} ${response.statusText} - ${JSON.stringify(errorBody.error?.message || errorBody)}`);
            err.response = response;
            throw err;
        }
    
        const result = await response.json();
        let base64Data;
    
        if (model === 'imagen-3.0-generate-002') {
            if (!result.predictions || result.predictions.length === 0 || !result.predictions[0].bytesBase64Encoded) {
                throw new Error("A API (Imagen) retornou uma resposta inválida ou vazia.");
            }
            base64Data = result.predictions[0].bytesBase64Encoded;
        } else { // gemini-2.5-flash-image-preview
            const candidate = result?.candidates?.[0];
            if (!candidate) {
                const blockReason = result?.promptFeedback?.blockReason;
                if (blockReason) {
                    throw new Error(`Seu pedido foi bloqueado: ${blockReason}. Por favor, ajuste o seu prompt.`);
                }
                throw new Error("A API (Gemini) retornou uma resposta inválida ou vazia.");
            }
            if (candidate.finishReason && candidate.finishReason !== 'STOP') {
                throw new Error(`A geração foi interrompida: ${candidate.finishReason}. Isso pode ocorrer por motivos de segurança. Por favor, tente novamente ou ajuste seu prompt.`);
            }
            base64Data = candidate?.content?.parts?.find(p => p.inlineData)?.inlineData?.data;
            if (!base64Data) {
                const textResponse = candidate?.content?.parts?.find(p => p.text)?.text;
                if (textResponse) {
                    throw new Error(`A API retornou um texto em vez de uma imagem: "${textResponse}"`);
                }
                throw new Error("Nenhuma imagem foi retornada pela API. O conteúdo pode ter sido bloqueado por segurança ou o prompt não foi claro.");
            }
        }
    
        return `data:image/png;base64,${base64Data}`;
    };

    const executeTask = async (task) => {
        const { id, mode, prompt: fullPrompt, inputImage: taskInputImage, overrides, renderName } = task;
        const controller = new AbortController();
        taskControllers.current[id] = controller;

        try {
            let model;
            let payload;

            if (mode === 'generate') {
                model = 'imagen-3.0-generate-002';
                payload = {
                    instances: [{ prompt: fullPrompt }],
                    parameters: { "sampleCount": 1 }
                };
            } else if (mode === 'edit') {
                model = 'gemini-2.5-flash-image-preview';
                let parts = [{ text: fullPrompt }];
                if (taskInputImage) {
                    parts.push({ inlineData: { mimeType: 'image/png', data: taskInputImage.split(',')[1] } });
                }
                if (overrides.mask) {
                    parts.push({ inlineData: { mimeType: 'image/png', data: overrides.mask.split(',')[1] } });
                }
                payload = {
                    contents: [{ parts }],
                    generationConfig: { responseModalities: ['IMAGE'] }
                };
            } else {
                throw new Error(`Modo de tarefa não suportado: ${mode}`);
            }

            const resultUrl = await callImageApi(model, payload, controller.signal);
            
            if (mode === 'edit') {
                const composedImageUrl = await composeImages(taskInputImage, resultUrl);
                setEditHistory(prevHistory => {
                    const newHistoryItem = { src: composedImageUrl, name: renderName };
                    setActiveEditIndex(prevHistory.length);
                    return [...prevHistory, newHistoryItem];
                });
            } else {
                setOutputImage(resultUrl);
            }
            
            setTaskQueue(prev => prev.map(t => t.id === id ? { ...t, status: 'completed' } : t));

        } catch (err) {
            const isCancelled = err.name === 'AbortError';
            if (!isCancelled) {
                handleApiError(err);
                setTaskQueue(prev => prev.map(t => t.id === id ? { ...t, status: 'failed' } : t));
            }
        } finally {
            delete taskControllers.current[id];
        }
    };

    const processQueue = async () => {
        if (isLoading) return;
        const nextTask = taskQueue.find(t => t.status === 'queued');
        if (!nextTask) return;

        setIsLoading(true);
        setTaskQueue(prev => prev.map(t => t.id === nextTask.id ? { ...t, status: 'processing' } : t));
        await executeTask(nextTask);
        setIsLoading(false);
    };

    useEffect(() => {
        processQueue();
    }, [taskQueue, isLoading]);

    const handleModeChange = (newMode) => {
        setMode(newMode);
        setInputImage(null);
        setOutputImage(null);
        setIsImageLoadedForEditing(false);
        setEditHistory([]);
        setActiveEditIndex(0);
        setDescriptionImage(null);
        setEditCounter(1);
    };
    
    const handleGoogleLogin = async () => {
        if (!auth) return;
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
        } catch (error) {
            console.error("Google Sign-In Error:", error);
            setError("Falha ao fazer login com Google.");
        }
    };

    const handleLogout = async () => {
        if (!auth) return;
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Sign-Out Error:", error);
            setError("Falha ao fazer logout.");
        }
    };
    
    const handleApiKeyChange = (key) => {
        setUserApiKey(key);
        localStorage.setItem('userApiKey', key);
    };

    const handleFileChange = (e, setImage) => {
        const file = e.target.files[0];
        if (file) {
            setIsImageLoadedForEditing(false);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const clearInputImage = (e) => {
        if (e) e.stopPropagation();
        setInputImage(null);
        setIsImageLoadedForEditing(false);
        setEditHistory([]);
        setActiveEditIndex(0);
        setEditCounter(1);
        const fileInput = document.getElementById('image-upload');
        if(fileInput) fileInput.value = '';
    }
    
    const cancelTasks = (filter) => {
        setTaskQueue(prev =>
            prev.map(task => {
                let shouldCancel = false;
                if (filter === 'active' && task.status === 'processing') shouldCancel = true;
                if (filter === 'queue' && task.status === 'queued') shouldCancel = true;
                if (filter === 'all' && (task.status === 'processing' || task.status === 'queued')) shouldCancel = true;

                if (shouldCancel) {
                    if (taskControllers.current[task.id]) {
                        taskControllers.current[task.id].abort();
                        delete taskControllers.current[task.id];
                    }
                    return { ...task, status: 'cancelled' };
                }
                return task;
            })
        );
    };
    
    const deleteTaskFromHistory = (taskIdToDelete) => {
        setTaskQueue(prev => prev.filter(task => task.id !== taskIdToDelete));
    };

    const clearTaskHistory = () => {
        setTaskQueue(prev => prev.filter(task => task.status === 'queued' || task.status === 'processing'));
    };
    
    const createEditPrompt = (basePrompt, strength, seamless, autoContext) => {
        let instruction = '';
        const strengthValue = parseInt(strength);

        if (strengthValue <= 35) {
            instruction = `Perform a subtle change to the masked area, preserving the original content as much as possible. New content should be: "${basePrompt}"`;
        } else if (strengthValue <= 70) {
            instruction = `Perform a balanced change to the masked area, integrating the new content naturally. New content should be: "${basePrompt}"`;
        } else {
            instruction = `Completely replace the masked area. New content should be: "${basePrompt}"`;
        }

        if (seamless) {
            instruction += " The final result must have seamless blending with the unmasked area.";
        }
        if (autoContext) {
            instruction += " Use the surrounding image as context for the edit.";
        }

        return `Inpainting: ${instruction.trim()}`;
    };


    const handleSubmit = (overrides = {}) => {
        if (!prompt && (mode === 'generate' || mode === 'edit')) {
            setError("Por favor, forneça um prompt.");
            return;
        }
        
        let imageForTask = inputImage;
        let finalPrompt = `${style} ${prompt}`.trim();

        const taskId = `task_${Date.now()}`;
        const task = {
            id: taskId,
            status: 'queued',
            mode,
            prompt: finalPrompt,
            inputImage: imageForTask,
            overrides,
            timestamp: new Date().toLocaleTimeString()
        };

        if(mode === 'edit') {
            if (editHistory.length === 0) {
                setError("Carregue uma imagem para edição primeiro.");
                return;
            }
            task.inputImage = editHistory[activeEditIndex].src;
            setEditHistory(prev => prev.slice(0, activeEditIndex + 1));
            
            task.prompt = createEditPrompt(prompt, editStrength, isSeamless, useAutoContext);
            
            task.renderName = `${editCounter}`;
            setEditCounter(prev => prev + 1);
        }

        if (!task.inputImage && ['edit'].includes(mode)){
            setError("Por favor, faça o upload de uma imagem.");
            return;
        }
        
        setError(null);
        setTaskQueue(prev => [task, ...prev]);
    };
    
    const handleImprovePrompt = async () => {
        if (!prompt) {
            setError("Por favor, escreva um prompt primeiro.");
            return;
        }
        setIsImprovingPrompt(true);
        setError(null);

        const systemPrompt = "You are an expert in creating detailed, artistic prompts for image generation AIs. Enhance the user's following prompt to be more descriptive, vivid, and specific. Add details about lighting, style, composition, and atmosphere. Respond only with the enhanced prompt, without any other introduction or explanation.";

        try {
            const improvedPromptText = await callTextApi(prompt, systemPrompt);
            setPrompt(improvedPromptText.trim());
        } catch (err) {
            handleApiError(err);
        } finally {
            setIsImprovingPrompt(false);
        }
    };

    const handleGenerateDescription = async () => {
        if (!descriptionImage) {
            setError("Por favor, faça o upload de uma imagem de referência.");
            return;
        }
        setIsGeneratingDescription(true);
        setError(null);

        const descriptionPrompt = "Analyze the image and describe ONLY its composition in a single, concise sentence. Focus on the main elements, their placement, and the framing. Respond only with the composition description.";

        try {
            const generatedDescription = await callImageUnderstandingApi(descriptionPrompt, descriptionImage);
            setPrompt(generatedDescription.trim());
        } catch (err) {
            handleApiError(err);
        } finally {
            setIsGeneratingDescription(false);
        }
    };
    
    const triggerDownload = (dataUrl, filename) => {
        if (!dataUrl) return;
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = filename || `artano_image_${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const handleDownload = () => {
        const imageToDownload = (mode === 'edit' && editHistory.length > 0) ? editHistory[activeEditIndex].src : outputImage;
        const cleanPrompt = prompt.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const filename = `artano_${cleanPrompt.slice(0, 20)}_${Date.now()}.png`;
        triggerDownload(imageToDownload, filename);
    }
    
    const handleLoadForEditing = () => {
        if (!inputImage) return;
        setEditHistory([{ src: inputImage, name: 'Original' }]);
        setActiveEditIndex(0);
        setIsImageLoadedForEditing(true);
        setEditCounter(1);
    };

    const handleDeleteHistory = (indexToDelete) => {
        if (indexToDelete === 0) return; 
        
        setEditHistory(prev => prev.filter((_, index) => index !== indexToDelete));
        
        setActiveEditIndex(prevActive => {
            if (prevActive === indexToDelete) {
                return prevActive - 1;
            }
            if (prevActive > indexToDelete) {
                return prevActive - 1;
            }
            return prevActive;
        });
    };
    
    const renderControls = () => {
        const needsUpload = ['edit'];
        
        const uploadSection = (
             <div className="w-full flex flex-col gap-3">
                {inputImage ? (
                    <div className="relative group">
                        <img src={inputImage} alt="Input" className="rounded-lg w-full max-h-40 object-contain" />
                        <button onClick={clearInputImage} className="absolute top-2 right-2 bg-black bg-opacity-50 rounded-full p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <IconX/>
                        </button>
                    </div>
                ) : (
                    <label htmlFor="image-upload" className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-600 border-dashed rounded-lg cursor-pointer bg-gray-700 hover:bg-gray-600">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6 text-gray-400">
                            <IconUpload />
                            <p className="mb-2 text-sm">Clique para fazer upload ou arraste</p>
                            <p className="text-xs">PNG, JPG</p>
                        </div>
                        <input id="image-upload" type="file" className="hidden" accept="image/png, image/jpeg" onChange={(e) => handleFileChange(e, setInputImage)} />
                    </label>
                )}
                {mode === 'edit' && inputImage && !isImageLoadedForEditing && (
                    <button onClick={handleLoadForEditing} className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-lg transition-colors">Carregar para Edição</button>
                )}
            </div>
        );

        const promptSection = (
            <div className="relative w-full">
                <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder={
                        mode === 'edit' ? "Descreva o que você quer na área selecionada..." :
                        "Descreva a imagem que você quer criar..."
                    }
                    className="bg-gray-700 border border-gray-600 rounded-lg p-3 pr-12 w-full h-24 resize-none text-white placeholder-gray-400 focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
                <button
                    onClick={handleImprovePrompt}
                    disabled={isImprovingPrompt || !prompt}
                    className="absolute top-3 right-3 bg-indigo-500 hover:bg-indigo-600 text-white p-2 rounded-full transition-all disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center"
                    title="✨ Melhorar Prompt com IA"
                >
                    {isImprovingPrompt ? <SpinnerIcon /> : <IconSparkles/>}
                </button>
            </div>
        );
        
        const describeImageSection = (
            <div className="w-full flex flex-col gap-3 bg-gray-700 p-3 rounded-lg">
                <h4 className="text-sm font-semibold text-gray-300">Gerar descrição de uma imagem</h4>
                 {descriptionImage ? (
                    <div className="relative group">
                        <img src={descriptionImage} alt="Input para descrição" className="rounded-lg w-full max-h-32 object-contain" />
                        <button onClick={() => setDescriptionImage(null)} className="absolute top-1 right-1 bg-black bg-opacity-50 rounded-full p-1 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                            <IconX width="16" height="16"/>
                        </button>
                    </div>
                ) : (
                    <label htmlFor="describe-image-upload" className="flex flex-col items-center justify-center w-full h-24 border-2 border-gray-600 border-dashed rounded-lg cursor-pointer bg-gray-800 hover:bg-gray-700/50">
                        <div className="flex flex-col items-center justify-center text-gray-400">
                            <IconUpload width="20" height="20" />
                            <p className="text-xs">Upload de referência</p>
                        </div>
                        <input id="describe-image-upload" type="file" className="hidden" accept="image/png, image/jpeg" onChange={(e) => handleFileChange(e, setDescriptionImage)} />
                    </label>
                 )}
                 <button onClick={handleGenerateDescription} disabled={isGeneratingDescription || !descriptionImage} className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-3 rounded-lg transition-colors disabled:bg-gray-500 text-sm flex items-center justify-center gap-2">
                    {isGeneratingDescription && <SpinnerIcon />} Gerar Descrição
                 </button>
            </div>
        );


        const styleSection = (
             <select
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="bg-gray-700 border border-gray-600 rounded-lg p-3 w-full text-white focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            >
                <option value="">Sem estilo pré-definido</option>
                <option value="Fotografia realista, 8k, alta definição, cinematográfico,">Realista</option>
                <option value="Estilo cartoon, colorido, vibrante, arte digital,">Cartoon</option>
                <option value="Desenho de arquitetura, linhas limpas, renderização,">Arquitetônico</option>
                <option value="Arte conceitual, fantasia, épico, detalhado,">Conceitual</option>
                <option value="Estilo minimalista, simples, cores sólidas,">Minimalista</option>
                <option value="Futurista, sci-fi, neon, cibernético,">Futurista</option>
            </select>
        );

        const actionButtonSection = (
             <>
                {mode === 'generate' && (
                     <button onClick={() => handleSubmit()} disabled={isLoading || !prompt} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-colors disabled:bg-gray-500">Gerar Imagem</button>
                )}
            </>
        );

        return (
            <div className="bg-gray-800 p-6 rounded-xl flex flex-col gap-4 w-full">
                {needsUpload.includes(mode) && uploadSection}
                {promptSection}
                {describeImageSection}
                {styleSection}

                {mode === 'edit' && (
                    <div className="bg-gray-700 p-3 rounded-lg flex flex-col gap-3 text-sm">
                        <h4 className="text-sm font-semibold text-gray-300 -mb-1">Opções de Edição</h4>
                        <div>
                        <label htmlFor="strength" className="text-xs text-gray-400">Força da Edição: {editStrength}%</label>
                        <input id="strength" type="range" min="10" max="100" value={editStrength} onChange={(e) => setEditStrength(e.target.value)} className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-indigo-500" />
                        </div>
                        <div className="flex justify-between items-center text-xs text-gray-300">
                        <label htmlFor="seamless" className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" id="seamless" checked={isSeamless} onChange={(e) => setIsSeamless(e.target.checked)} className="w-4 h-4 text-indigo-600 bg-gray-800 border-gray-600 rounded focus:ring-indigo-500" />
                            Integração Suave
                        </label>
                        <label htmlFor="auto-context" className="flex items-center gap-2 cursor-pointer">
                            <input type="checkbox" id="auto-context" checked={useAutoContext} onChange={(e) => setUseAutoContext(e.target.checked)} className="w-4 h-4 text-indigo-600 bg-gray-800 border-gray-600 rounded focus:ring-indigo-500" />
                            Contexto Automático
                        </label>
                        </div>
                    </div>
                )}
                
                {actionButtonSection}
            </div>
        );
    };
    
    // --- Estrutura da UI ---
    const MODES = [
        { id: 'generate', label: 'Gerar Imagem', icon: <IconGenerate/> },
        { id: 'edit', label: 'Editar (Inpainting)', icon: <IconEdit/> },
    ];
    
    const AuthSection = () => {
        if (isAuthLoading) {
            return (
                <div className="bg-gray-800 p-4 rounded-xl flex items-center justify-center h-[140px]">
                    <p className="text-gray-400">Carregando...</p>
                </div>
            );
        }

        if (!user) { return <div className="h-10"></div>; }
        
        if (user.isAnonymous) {
            return (
                <button onClick={handleGoogleLogin} className="w-full flex items-center justify-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    <IconGoogle /> <span>Fazer Login com Google</span>
                </button>
            );
        }
        
        if (!user.displayName || !user.photoURL) {
            return (
                 <div className="bg-gray-800 p-4 rounded-xl flex items-center justify-center h-[140px]">
                     <p className="text-gray-400 text-sm">Finalizando login...</p>
                 </div>
            );
        }

        return (
            <div className="bg-gray-800 p-4 rounded-xl flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <img src={user.photoURL} alt={user.displayName} className="w-10 h-10 rounded-full" />
                    <div className="flex-1">
                        <p className="font-semibold text-sm">{user.displayName}</p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                    </div>
                    <button onClick={handleLogout} className="text-gray-400 hover:text-white text-sm">Sair</button>
                </div>
                 <div>
                    <label htmlFor="api-key" className="text-xs font-medium text-gray-300">Sua Chave de API (Google AI Studio)</label>
                    <input id="api-key" type="password" value={userApiKey} onChange={(e) => handleApiKeyChange(e.target.value)} placeholder="Cole sua chave de API aqui" className="mt-1 bg-gray-700 border border-gray-600 rounded-lg p-2 w-full text-white text-sm placeholder-gray-500 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
                </div>
            </div>
        );
    };
    
    return (
        <div className="bg-gray-900 text-white min-h-screen font-sans flex flex-col lg:flex-row">
            <aside className="w-full lg:w-96 p-4 lg:p-6 flex flex-col gap-6 border-r border-gray-800 overflow-y-auto">
                <header className='flex flex-col gap-4'>
                    <div className='text-center lg:text-left'>
                        <h1 className="text-3xl font-bold">Artano <span className="text-indigo-400">1.0</span></h1>
                        <p className="text-gray-400 text-sm">Sua ferramenta de criação visual com IA.</p>
                    </div>
                    <AuthSection/>
                </header>

                <nav className="grid grid-cols-2 gap-3">
                    {MODES.map(m => ( <button key={m.id} onClick={() => handleModeChange(m.id)} className={`flex flex-col items-center justify-center gap-2 p-4 rounded-lg transition-colors text-sm ${mode === m.id ? 'bg-indigo-600 text-white' : 'bg-gray-800 hover:bg-gray-700 text-gray-300'}`}> {m.icon} <span>{m.label}</span> </button> ))}
                </nav>

                {renderControls()}

                {error && <div className="bg-red-900 border border-red-700 text-red-200 p-3 rounded-lg text-sm">{error}</div>}

                 <div className="bg-gray-800 p-4 rounded-xl flex flex-col gap-3">
                    <h3 className="font-bold text-lg">Fila de Tarefas</h3>
                    <div className="h-32 overflow-y-auto space-y-2 pr-2">
                        {taskQueue.length > 0 ? taskQueue.map(task => (
                            <div key={task.id} className="bg-gray-700 p-2 rounded-lg text-xs flex justify-between items-center">
                                <div className="flex flex-col overflow-hidden">
                                    <span className="font-semibold">{task.renderName ? `Edição #${task.renderName}` : task.mode}</span>
                                    <span className="text-gray-400 truncate w-40">{task.prompt}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className={`px-2 py-1 rounded-full text-white text-xs ${ task.status === 'processing' ? 'bg-blue-500 animate-pulse' : task.status === 'completed' ? 'bg-green-500' : task.status === 'cancelled' ? 'bg-yellow-600' : task.status === 'queued' ? 'bg-gray-500' : 'bg-red-500' }`}>{task.status}</span>
                                    {(task.status === 'processing' || task.status === 'queued') ? (
                                        <button onClick={() => cancelTasks(task.status === 'processing' ? 'active' : 'queue')} title="Cancelar tarefa" className="text-red-400 hover:text-red-300 pr-1"> <IconX width="16" height="16"/> </button>
                                    ) : (
                                        <button onClick={() => deleteTaskFromHistory(task.id)} title="Remover da lista" className="text-gray-500 hover:text-red-400 pr-1"> <IconX width="16" height="16"/> </button>
                                    )}
                                </div>
                            </div>
                        )) : ( <p className="text-gray-500 text-sm text-center pt-8">Nenhuma tarefa em andamento.</p> )}
                    </div>
                    <div className="flex justify-between items-center border-t border-gray-700 pt-2 text-xs">
                        <div className="flex gap-4">
                            <button onClick={() => cancelTasks('active')} className="text-red-400 hover:text-red-300 disabled:text-gray-600" disabled={!taskQueue.some(t => t.status === 'processing')}>Cancelar Ativo</button>
                            <button onClick={() => cancelTasks('queue')} className="text-red-400 hover:text-red-300 disabled:text-gray-600" disabled={!taskQueue.some(t => t.status === 'queued')}>Cancelar Fila</button>
                            <button onClick={() => cancelTasks('all')} className="text-red-400 hover:text-red-300 disabled:text-gray-600" disabled={!taskQueue.some(t => t.status === 'processing' || t.status === 'queued')}>Cancelar Todos</button>
                        </div>
                        <button
                            onClick={clearTaskHistory}
                            className="text-gray-400 hover:text-white disabled:text-gray-600 disabled:cursor-not-allowed"
                            disabled={!taskQueue.some(t => ['completed', 'failed', 'cancelled'].includes(t.status))}
                        >
                            Limpar Histórico
                        </button>
                    </div>
                </div>
            </aside>

            <main className="flex-1 p-4 lg:p-8 flex flex-col items-center justify-center bg-black bg-opacity-20">
                 <div className="w-full h-full max-w-full max-h-full flex flex-col items-center justify-center gap-6">
                    {mode === 'edit' && isImageLoadedForEditing ? (
                        <CanvasEditor 
                            imageSrc={editHistory[activeEditIndex]?.src} 
                            onSubmit={(maskData) => handleSubmit({ mask: maskData })} 
                            onCancel={clearInputImage}
                            history={editHistory}
                            onSelectHistory={setActiveEditIndex}
                            onDeleteHistory={handleDeleteHistory}
                            onDownload={triggerDownload}
                            activeHistoryIndex={activeEditIndex}
                        />
                    ) : outputImage ? (
                        <div className="relative group w-full h-full flex items-center justify-center">
                            <img src={outputImage} alt="Generated output" className="rounded-xl shadow-2xl max-w-full max-h-full object-contain" />
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4 bg-black bg-opacity-50 p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                                <button onClick={handleDownload} className="text-white hover:text-indigo-400"> <IconDownload /> </button>
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center text-gray-500 h-full w-full bg-gray-800 bg-opacity-50 rounded-xl border-2 border-dashed border-gray-700">
                            <p>Sua imagem aparecerá aqui</p>
                            <p className="text-sm">Ajuste os controles à esquerda e clique em "Gerar"</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}


