import { useEffect, useRef } from "react";
import * as THREE from "three";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { Link } from "react-router-dom";

gsap.registerPlugin(ScrollTrigger);

export default function HomeWebGL() {
    const containerBgRef = useRef<HTMLDivElement>(null);
    const containerFgRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerBgRef.current || !containerFgRef.current) return;

        // Remove existing child nodes to handle StrictMode re-mounts properly
        while (containerBgRef.current.firstChild) { containerBgRef.current.removeChild(containerBgRef.current.firstChild); }
        while (containerFgRef.current.firstChild) { containerFgRef.current.removeChild(containerFgRef.current.firstChild); }

        // --- Setup Dual Renderers ---
        // We use two renderers with the exact same camera to perfectly sandwich the DOM text
        const sceneBg = new THREE.Scene(); // Holds the globe
        const sceneFg = new THREE.Scene(); // Holds the overlapping lines
        sceneBg.fog = new THREE.FogExp2(0x12081e, 0.02);

        const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 1000);
        camera.position.z = 24;
        camera.position.y = -2;

        const rendererBg = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        rendererBg.setSize(window.innerWidth, window.innerHeight);
        rendererBg.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        containerBgRef.current.appendChild(rendererBg.domElement);

        const rendererFg = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        rendererFg.setSize(window.innerWidth, window.innerHeight);
        rendererFg.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        containerFgRef.current.appendChild(rendererFg.domElement);

        // --- 1. Background Scene: The Continent Globe ---
        const globeGroup = new THREE.Group();
        sceneBg.add(globeGroup);

        // Semi-transparent dark core allows back-side dots to show through dimly (like the original)
        const coreGeometry = new THREE.SphereGeometry(9.8, 32, 32);
        const coreMaterial = new THREE.MeshBasicMaterial({
            color: 0x12081e,
            transparent: true,
            opacity: 0.9
        });
        const coreSphere = new THREE.Mesh(coreGeometry, coreMaterial);
        globeGroup.add(coreSphere);

        let globeDots: THREE.Points | null = null;

        function buildContinentGlobe(imageCanvas: HTMLCanvasElement) {
            if (globeDots) globeGroup.remove(globeDots);

            // High density grid for blocky continent dots
            const latLines = 100;
            const lonLines = 200;
            const radius = 10;
            const positions: number[] = [];
            const colors: number[] = [];
            const colorBase = new THREE.Color(0xffffff);

            const ctx = imageCanvas.getContext('2d');
            if (!ctx) return;
            const imgWidth = imageCanvas.width;
            const imgHeight = imageCanvas.height;
            const imgData = ctx.getImageData(0, 0, imgWidth, imgHeight).data;

            for (let lat = 0; lat <= latLines; lat++) {
                const v = lat / latLines;
                const phi = v * Math.PI;

                for (let lon = 0; lon <= lonLines; lon++) {
                    const u = lon / lonLines;
                    const theta = u * Math.PI * 2;

                    const x = Math.floor(u * (imgWidth - 1));
                    const y = Math.floor(v * (imgHeight - 1));
                    const index = (y * imgWidth + x) * 4;

                    // Specular map: water is white, land is black. So if value < 128, it's land.
                    if (imgData[index] < 128) {
                        // Offset theta to align continents perfectly (Americas in front)
                        const adjustedTheta = theta - Math.PI / 1.5;

                        const px = -radius * Math.sin(phi) * Math.cos(adjustedTheta);
                        const py = radius * Math.cos(phi);
                        const pz = radius * Math.sin(phi) * Math.sin(adjustedTheta);

                        positions.push(px, py, pz);

                        // Randomize slightly for tech-feel
                        const shade = 0.5 + Math.random() * 0.5;
                        colors.push(colorBase.r * shade, colorBase.g * shade, colorBase.b * shade);
                    }
                }
            }

            const geometry = new THREE.BufferGeometry();
            geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
            geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

            // Square texture for the blocky look
            const canvas = document.createElement('canvas');
            canvas.width = 16; canvas.height = 16;
            const dotCtx = canvas.getContext('2d');
            if (dotCtx) {
                dotCtx.fillStyle = '#ffffff';
                dotCtx.fillRect(0, 0, 16, 16);
            }
            const texture = new THREE.CanvasTexture(canvas);

            const material = new THREE.PointsMaterial({
                size: 0.16,
                vertexColors: true,
                map: texture,
                transparent: true,
                opacity: 0.8,
                alphaTest: 0.1
            });

            globeDots = new THREE.Points(geometry, material);
            globeGroup.add(globeDots);
        }

        // Load Earth mask
        const img = new Image();
        img.crossOrigin = "Anonymous";
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.width;
            canvas.height = img.height;
            const ctx = canvas.getContext('2d');
            if (ctx) {
                ctx.drawImage(img, 0, 0);
                buildContinentGlobe(canvas);
            }
        };
        // Highly reliable CDN for standard Three.js earth specular map
        img.src = "https://raw.githubusercontent.com/mrdoob/three.js/master/examples/textures/planets/earth_specular_2048.jpg";

        // Initial Tilt
        globeGroup.rotation.z = 0.2;
        globeGroup.rotation.x = 0.3;

        // --- 2. Foreground Scene: The "In and Out" Fabric Lines ---
        const linesGroup = new THREE.Group();
        sceneFg.add(linesGroup); // Added to the foreground scene!

        // Sync initial rotation with globe so they stick to the same points
        linesGroup.rotation.z = 0.2;
        linesGroup.rotation.x = 0.3;

        const lineCount = 12;
        // Exactly matching a.html pink/purple/orange theme
        const lineColors = ['#d946ef', '#f97316', '#ffffff', '#ec4899'];

        // Create base pulse texture for the "Point A to Point B" data flow effect
        const pulseCanvas = document.createElement('canvas');
        pulseCanvas.width = 512;
        pulseCanvas.height = 4;
        const pulseCtx = pulseCanvas.getContext('2d');
        if (pulseCtx) {
            const pulseGrad = pulseCtx.createLinearGradient(0, 0, 512, 0);
            pulseGrad.addColorStop(0, "rgba(255,255,255,0.05)"); // Faint tail
            pulseGrad.addColorStop(0.5, "rgba(255,255,255,0.05)"); // Faint tail
            pulseGrad.addColorStop(0.95, "rgba(255,255,255,1)");   // Bright pulse head
            pulseGrad.addColorStop(1, "rgba(255,255,255,0.05)");
            pulseCtx.fillStyle = pulseGrad;
            pulseCtx.fillRect(0, 0, 512, 4);
        }

        const basePulseTexture = new THREE.CanvasTexture(pulseCanvas);
        basePulseTexture.wrapS = THREE.RepeatWrapping;
        basePulseTexture.wrapT = THREE.RepeatWrapping;

        const animatedLines: { texture: THREE.CanvasTexture, speed: number }[] = [];

        for (let i = 0; i < lineCount; i++) {
            const r = 10;

            // To make lines weave "in and out", we put start/end points inside the sphere
            // and the control point far outside.
            const startRadius = r - (Math.random() * 3); // Deep inside
            const endRadius = r - (Math.random() * 3);   // Deep inside

            const lat1 = (Math.random() - 0.5) * Math.PI;
            const lon1 = Math.random() * Math.PI * 2;
            const lat2 = (Math.random() - 0.5) * Math.PI;
            const lon2 = Math.random() * Math.PI * 2;

            const startPoint = new THREE.Vector3().setFromSphericalCoords(startRadius, lat1 + Math.PI / 2, lon1);
            const endPoint = new THREE.Vector3().setFromSphericalCoords(endRadius, lat2 + Math.PI / 2, lon2);

            // Control point way outside to make the arch in and out of the globe
            const dist = startPoint.distanceTo(endPoint);
            const midPoint = startPoint.clone().add(endPoint).multiplyScalar(0.5).normalize();
            midPoint.multiplyScalar(r + 2 + dist * 0.5 + Math.random() * 4);

            const curve = new THREE.QuadraticBezierCurve3(startPoint, midPoint, endPoint);
            const tubeGeo = new THREE.TubeGeometry(curve, 64, 0.04, 8, false);

            // Clone texture for individual animation so they don't pulse at the same time
            const tex = basePulseTexture.clone();
            tex.needsUpdate = true;
            tex.offset.x = Math.random(); // Random start position

            // Solid, glowing color
            const colorStr = lineColors[Math.floor(Math.random() * lineColors.length)];
            const tubeMat = new THREE.MeshBasicMaterial({
                color: new THREE.Color(colorStr),
                map: tex,
                transparent: true,
                opacity: 0.9,
                blending: THREE.AdditiveBlending, // Glow effect
                depthWrite: false
            });

            const tube = new THREE.Mesh(tubeGeo, tubeMat);
            linesGroup.add(tube);

            // Store for the animation loop
            animatedLines.push({
                texture: tex,
                speed: 0.003 + Math.random() * 0.005 // Random pulse speed
            });
        }

        // --- 3. Animation Loop ---
        const clock = new THREE.Clock();
        let animationId = 0;

        function animate() {
            animationId = requestAnimationFrame(animate);
            const elapsedTime = clock.getElapsedTime();

            // Globe and paths move together extremely slowly
            globeGroup.rotation.y = elapsedTime * 0.002;
            linesGroup.rotation.y = elapsedTime * 0.002;

            // Pulse animates from Point A to Point B along the curve
            animatedLines.forEach(line => {
                line.texture.offset.x -= line.speed;
            });

            // Render both layers sandwiching the DOM
            rendererBg.render(sceneBg, camera);
            rendererFg.render(sceneFg, camera);
        }

        animate();

        // --- 4. Responsive ---
        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            rendererBg.setSize(window.innerWidth, window.innerHeight);
            rendererFg.setSize(window.innerWidth, window.innerHeight);
        };
        window.addEventListener('resize', handleResize);

        // Initial positioning
        camera.position.y = 0;

        // --- GSAP Scroll Animations EXACTLY from a.html ---
        const ctx = gsap.context(() => {
            // 1. Hero Scroll Animation: Bring globe down to form a half-hemisphere at the bottom
            let tl = gsap.timeline({
                scrollTrigger: {
                    trigger: ".hero-section",
                    start: "top top",
                    end: "bottom top",
                    scrub: 1,
                    pin: true, // Pin the hero section while animating
                }
            });

            tl.to(globeGroup.position, { y: -16, ease: "power1.inOut" }, 0)
                .to(linesGroup.position, { y: -16, ease: "power1.inOut" }, 0)
                .to(globeGroup.scale, { x: 1.8, y: 1.8, z: 1.8, ease: "power1.inOut" }, 0)
                .to(linesGroup.scale, { x: 1.8, y: 1.8, z: 1.8, ease: "power1.inOut" }, 0)
                // Fade out foreground lines (threads) so they don't cover content below
                .to("#webgl-fg", { autoAlpha: 0, ease: "power1.inOut" }, 0)
                // Hide original hero text
                .to("#hero-massive-text, #hero-subtitle", { opacity: 0, scale: 0.8, ease: "power1.inOut" }, 0)
                // Show bottom glowing text
                .to("#globe-glow, #globe-text", { autoAlpha: 1, y: -50, ease: "power1.inOut" }, 0);

            // 2. Smart Ideas Horizontal Scroll Animation
            let smartIdeasTl = gsap.timeline({
                scrollTrigger: {
                    trigger: "#smart-ideas",
                    start: "top top",
                    end: "+=2000", // Scroll for 2000px length to scrub the cards
                    scrub: 1,
                    pin: true
                }
            });

            const wrapper = document.querySelector(".cards-wrapper") as HTMLElement;
            if (wrapper) {
                smartIdeasTl.to(wrapper, {
                    x: () => -(wrapper.scrollWidth - window.innerWidth + 100),
                    ease: "none"
                });
            }

            // 3. Tunnel Animation Logic
            const tunnelIconsContainer = document.querySelector('.tunnel-icons');
            if (tunnelIconsContainer && tunnelIconsContainer.children.length === 0) {
                const iconPaths = [
                    'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z',
                    'M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.34 2.88 2.88 0 012.9-3.22c.16 0 .32.02.48.06V10.4a6.34 6.34 0 00-3.38-.96 6.32 6.32 0 00-6.32 6.32 6.32 6.32 0 006.32 6.32 6.32 6.32 0 006.32-6.32V10.8a8.28 8.28 0 004.1 1.15v-3.4a4.87 4.87 0 01-2-1.86z',
                    'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z'
                ];

                for (let i = 0; i < 40; i++) {
                    const icon = document.createElement('div');
                    icon.className = 'absolute text-pink-500/60 opacity-0 tunnel-icon';
                    const size = Math.random() * 20 + 20;

                    const angle = Math.random() * Math.PI * 2;
                    const distance = Math.random() * 300 + 40;
                    const x = Math.cos(angle) * distance;
                    const y = Math.sin(angle) * distance;

                    icon.dataset.x = x.toString();
                    icon.dataset.y = y.toString();
                    icon.style.transform = `translate(${x}px, ${y}px) scale(0)`;
                    icon.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor"><path d="${iconPaths[i % 3]}"/></svg>`;
                    tunnelIconsContainer.appendChild(icon);
                }
            }

            let tunnelTl = gsap.timeline({
                scrollTrigger: {
                    trigger: "#tunnel-section",
                    start: "top top",
                    end: "+=1500",
                    scrub: 1,
                    pin: true
                }
            });

            tunnelTl.to("#tunnel-text", { opacity: 1, scale: 1, ease: "power2.out", duration: 2 }, 0)
                .to(".tunnel-icon", {
                    opacity: 1,
                    scale: "random(2, 6)",
                    x: (_index, target) => parseFloat(target.dataset.x || "0") * 4,
                    y: (_index, target) => parseFloat(target.dataset.y || "0") * 4,
                    ease: "power1.in",
                    stagger: { amount: 2, from: "center" },
                    duration: 3
                }, 0)
                .to(".tunnel-icon", { opacity: 0, duration: 1, stagger: { amount: 2, from: "center" } }, 1.5)
                .to("#center-star", { scale: 15, opacity: 0, duration: 2, ease: "power2.in" }, 2);

            // 4. Small Globe Stats Animation
            let statsTl = gsap.timeline({
                scrollTrigger: {
                    trigger: "#stats-section",
                    start: "top center", // Animate as section enters view
                    end: "center center",
                    scrub: 1
                }
            });

            // Bring the globe back up and scale it down to a small size
            statsTl.to(globeGroup.position, { y: 0, ease: "power2.inOut" }, 0)
                .to(linesGroup.position, { y: 0, ease: "power2.inOut" }, 0)
                .to(globeGroup.scale, { x: 0.6, y: 0.6, z: 0.6, ease: "power2.inOut" }, 0)
                .to(linesGroup.scale, { x: 0.6, y: 0.6, z: 0.6, ease: "power2.inOut" }, 0)
                .to("#stats-text", { opacity: 1, y: -20, ease: "power1.out" }, 0.5);
        });

        return () => {
            window.removeEventListener('resize', handleResize);
            cancelAnimationFrame(animationId);
            ctx.revert(); // revert GSAP context instead of using empty kill

            coreGeometry.dispose();
            coreMaterial.dispose();
            if (globeDots) {
                globeDots.geometry.dispose();
                (globeDots.material as THREE.Material).dispose();
            }

            if (containerBgRef.current && containerBgRef.current.contains(rendererBg.domElement)) {
                containerBgRef.current.removeChild(rendererBg.domElement);
            }
            if (containerFgRef.current && containerFgRef.current.contains(rendererFg.domElement)) {
                containerFgRef.current.removeChild(rendererFg.domElement);
            }
            rendererBg.dispose();
            rendererFg.dispose();
        };

    }, []);

    return (
        <>
            {/* Backgrounds & Canvases */}
            <div className="grid-overlay"></div>
            <div id="webgl-bg" ref={containerBgRef}></div>
            <div id="webgl-fg" ref={containerFgRef}></div>

            {/* Navigation */}
            <nav className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 glass-nav rounded-full px-8 py-3 w-[max-content]">
                <ul className="flex items-center space-x-6 text-sm font-semibold">
                    <li className="font-extrabold mr-4"><Link to="/">NETLAYER</Link></li>
                    <li className="relative group">
                        <span className="hover:opacity-70 transition cursor-pointer py-2">Products</span>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-60 bg-black/95 backdrop-blur-xl border border-white/10 rounded-xl p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                            <ul className="flex flex-col space-y-1">
                                <li><Link to="/products/internet-leased-line" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">Internet Leased Line</Link></li>
                                <li><Link to="/products/mpls-vpn" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">MPLS VPN</Link></li>
                                <li><Link to="/products/sd-wan" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">SD-WAN</Link></li>
                                <li><Link to="/products/managed-security" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">Managed Security</Link></li>
                                <li><Link to="/products/cloud-connect" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">Cloud Connect</Link></li>
                                <li><Link to="/products/dedicated-internet" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">Dedicated Internet</Link></li>
                            </ul>
                        </div>
                    </li>
                    <li className="relative group">
                        <span className="hover:opacity-70 transition cursor-pointer py-2">Solutions</span>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-52 bg-black/95 backdrop-blur-xl border border-white/10 rounded-xl p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                            <ul className="flex flex-col space-y-1">
                                <li><Link to="/solutions/enterprise" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">Enterprise</Link></li>
                                <li><Link to="/solutions/sme" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">SME & Startups</Link></li>
                                <li><Link to="/solutions/government" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">Government</Link></li>
                                <li><Link to="/solutions/healthcare" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">Healthcare</Link></li>
                            </ul>
                        </div>
                    </li>
                    <li className="relative group">
                        <span className="hover:opacity-70 transition cursor-pointer py-2">Platform</span>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-52 bg-black/95 backdrop-blur-xl border border-white/10 rounded-xl p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                            <ul className="flex flex-col space-y-1">
                                <li><Link to="/platform/customer-portal" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">Customer Portal</Link></li>
                                <li><Link to="/platform/network-status" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">Network Status</Link></li>
                                <li><Link to="/platform/api-docs" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">API Docs</Link></li>
                            </ul>
                        </div>
                    </li>
                    <li className="relative group">
                        <span className="hover:opacity-70 transition cursor-pointer py-2">Network</span>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 bg-black/95 backdrop-blur-xl border border-white/10 rounded-xl p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                            <ul className="flex flex-col space-y-1">
                                <li><Link to="/network/network-map" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">Network Map</Link></li>
                                <li><Link to="/network/pop-list" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">PoP List</Link></li>
                            </ul>
                        </div>
                    </li>
                    <li className="relative group">
                        <span className="hover:opacity-70 transition cursor-pointer py-2">Company</span>
                        <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 bg-black/95 backdrop-blur-xl border border-white/10 rounded-xl p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                            <ul className="flex flex-col space-y-1">
                                <li><Link to="/company/about" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">About Us</Link></li>
                                <li><Link to="/company/careers" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">Careers</Link></li>
                                <li><Link to="/company/partners" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">Partners</Link></li>
                                <li><Link to="/resources/news" className="block px-3 py-2 rounded-lg hover:bg-white/10 transition-colors text-white/90 hover:text-white font-medium">News</Link></li>
                            </ul>
                        </div>
                    </li>
                    <li><Link to="/contact" className="hover:opacity-70 transition p-2 bg-black text-white rounded">Request Feasibility</Link></li>
                </ul>
            </nav>

            {/* Accessibility Button */}
            <button className="accessibility-btn glass-nav rounded-full px-4 py-2 flex items-center space-x-2 text-sm font-semibold">
                <span className="bg-gray-300 px-2 py-1 rounded text-xs text-gray-700">OFF</span>
                <span>Accessibility</span>
            </button>

            {/* Main Content Flow */}
            <main className="content-layer">

                {/* Hero Section */}
                <section className="hero-section w-full pt-40 overflow-hidden" style={{ minHeight: '100vh', justifyContent: 'center' }}>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0">
                        <h1 id="hero-massive-text" className="title-massive font-black text-white" style={{ opacity: 0.05, whiteSpace: 'nowrap' }}>

                        </h1>
                    </div>

                    <div id="hero-subtitle" className="text-center relative z-20 w-full px-6 flex flex-col items-center">
                        <p className="text-xl md:text-3xl font-light max-w-3xl mx-auto leading-relaxed mb-4 text-white/90">
                            The Infrastructure Behind Your<br />
                            <span className="relative inline-block text-white font-medium pl-2 pr-2">
                                Uptime
                                {/* Pink Circle Annotation */}
                                <svg className="hand-drawn-circle" viewBox="0 0 100 50" preserveAspectRatio="none">
                                    <path d="M 50 5 C 80 5 95 20 95 25 C 95 35 70 45 50 45 C 20 45 5 35 5 25 C 5 15 30 5 50 5 Z" fill="none" stroke="#d946ef" strokeWidth="2" strokeLinecap="round" />
                                    <path d="M 40 5 C 60 4 80 8 90 20" fill="none" stroke="#d946ef" strokeWidth="2" strokeLinecap="round" />
                                </svg>
                            </span>.
                        </p>
                        <p className="text-base md:text-xl font-light max-w-2xl mx-auto leading-relaxed mb-10 text-white/70">
                            Dedicated <span className="relative inline-block text-white font-medium">leased lines
                                <svg className="hand-drawn-squiggle" viewBox="0 0 100 20" preserveAspectRatio="none">
                                    <path d="M 0 10 Q 10 0 20 10 T 40 10 T 60 10 T 80 10 T 100 10" fill="none" stroke="#f97316" strokeWidth="2.5" strokeLinecap="round" />
                                </svg>
                            </span>, MPLS & SD-WAN for enterprises that treat downtime as a four-letter word.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
                            <button className="bg-white text-black font-semibold rounded-full px-8 py-4 hover:scale-105 transition duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                                Check Feasibility
                            </button>
                            <button className="glass-nav font-semibold rounded-full px-8 py-4 hover:scale-105 transition duration-300">
                                See the Platform
                            </button>
                        </div>

                        <div className="flex flex-wrap justify-center gap-10 md:gap-20 text-center border-t border-white/10 pt-8 max-w-4xl mx-auto">
                            <div><div className="text-3xl md:text-4xl font-black text-[#d946ef]">99.9%</div><div className="text-sm font-semibold text-white/50 tracking-wider uppercase mt-1">Uptime SLA</div></div>
                            <div><div className="text-3xl md:text-4xl font-black text-[#d946ef]">50+</div><div className="text-sm font-semibold text-white/50 tracking-wider uppercase mt-1">PoPs Across India</div></div>
                            <div><div className="text-3xl md:text-4xl font-black text-[#d946ef]">&lt;3ms</div><div className="text-sm font-semibold text-white/50 tracking-wider uppercase mt-1">PoP Latency</div></div>
                        </div>
                    </div>

                    <div id="globe-glow" className="absolute bottom-[-10%] left-1/2 transform -translate-x-1/2 w-[80vw] h-[40vh] bg-[#d946ef] rounded-[50%] blur-[100px] opacity-0 pointer-events-none z-0"></div>
                    <div className="absolute bottom-[2%] left-1/2 transform -translate-x-1/2 pointer-events-none select-none z-10">
                        <h1 id="globe-text" className="title-massive opacity-0 text-white" style={{ whiteSpace: 'nowrap' }}>
                            NETLAYER
                        </h1>
                    </div>

                    <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-sm text-gray-400 font-semibold tracking-wide flex items-center gap-2 bg-black/50 px-4 py-2 rounded-full backdrop-blur-md">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div> Network Status: All Circuits Operational
                    </div>
                </section>

                {/* Spacer replaced by Marquee */}
                <section className="w-full mt-10 py-10 border-y border-white/5 bg-black/40 overflow-hidden relative z-20 backdrop-blur-md">
                    <p className="text-center text-xs text-white/40 mb-8 uppercase tracking-widest font-bold">Trusted by leading enterprises</p>
                    <div className="marquee-mask relative w-full overflow-hidden">
                        <div className="flex whitespace-nowrap animate-marquee items-center opacity-70 hover:opacity-100 transition duration-500">
                            {['Tech Mahindra', 'Infosys BPO', 'HDFC Bank', 'Reliance General', 'Wipro', 'Apollo Hospitals', 'Tata Steel', 'Manipal Health', 'ICICI Prudential', 'HCLTech', 'Tech Mahindra', 'Infosys BPO', 'HDFC Bank', 'Reliance General', 'Wipro', 'Apollo Hospitals', 'Tata Steel', 'Manipal Health', 'ICICI Prudential', 'HCLTech'].map((name, i) => (
                                <span key={i} className="mx-10 text-xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-500">{name}</span>
                            ))}
                        </div>
                    </div>
                </section>

                {/* New Connectivity Section before Smart Ideas */}
                <section className="pt-32 pb-16 w-full max-w-7xl mx-auto px-6 relative z-20" id="connectivity">
                    <div className="text-center max-w-4xl mx-auto mb-20">
                        <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight leading-tight">Your business runs on bandwidth. We make sure it never stops.</h2>
                        <p className="text-lg md:text-xl text-white/60 leading-relaxed font-light">
                            Most ISPs sell you a pipe and disappear. Netlayer is different. We deliver dedicated, symmetric connectivity with real-time visibility into every circuit, every metric, every SLA — through a platform your IT team actually wants to use.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="glass-card p-10 rounded-3xl text-center group cursor-default">
                            <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#d946ef] to-[#4a1d6e] group-hover:from-white group-hover:to-[#d946ef] transition duration-500">50+</div>
                            <div className="text-sm font-semibold uppercase tracking-wider text-white/50 mt-4">Cities</div>
                        </div>
                        <div className="glass-card p-10 rounded-3xl text-center group cursor-default">
                            <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#d946ef] to-[#4a1d6e] group-hover:from-white group-hover:to-[#d946ef] transition duration-500">100 Gbps</div>
                            <div className="text-sm font-semibold uppercase tracking-wider text-white/50 mt-4">Max BW</div>
                        </div>
                        <div className="glass-card p-10 rounded-3xl text-center group cursor-default">
                            <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-[#d946ef] to-[#4a1d6e] group-hover:from-white group-hover:to-[#d946ef] transition duration-500">500+</div>
                            <div className="text-sm font-semibold uppercase tracking-wider text-white/50 mt-4">Enterprise Clients</div>
                        </div>
                    </div>
                </section>

                {/* New Products Section */}
                <section className="py-16 w-full max-w-7xl mx-auto px-6 relative z-20">
                    <div className="mb-16 max-w-3xl">
                        <h2 className="text-4xl md:text-5xl font-black mb-4">What We Deliver</h2>
                        <p className="text-xl text-white/60 font-light">Connectivity products built for enterprises that don't compromise.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                        <div className="product-card p-10 rounded-3xl md:row-span-2 flex flex-col justify-end min-h-[400px]">
                            <div className="flex gap-2 mb-6 flex-wrap relative z-10">
                                <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full tracking-wider">DEDICATED</span>
                                <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full tracking-wider">SYMMETRIC</span>
                                <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full tracking-wider shadow-[0_0_10px_rgba(217,70,239,0.5)] border border-[#d946ef]">SLA</span>
                            </div>
                            <h3 className="text-3xl font-black mb-3 relative z-10">Internet Leased Line</h3>
                            <p className="text-white/60 text-lg leading-relaxed font-light relative z-10">Dedicated, symmetric bandwidth with guaranteed SLA. No sharing, no throttling.</p>
                        </div>

                        <div className="product-card p-8 rounded-3xl flex flex-col justify-center min-h-[250px]">
                            <div className="flex gap-2 mb-4 flex-wrap relative z-10">
                                <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full tracking-wider">PRIVATE</span>
                                <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full tracking-wider">MULTI-SITE</span>
                                <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full tracking-wider">QOS</span>
                            </div>
                            <h3 className="text-2xl font-black mb-2 relative z-10">MPLS VPN</h3>
                            <p className="text-white/60 font-light relative z-10">Private multi-site connectivity with QoS and traffic engineering.</p>
                        </div>

                        <div className="product-card p-8 rounded-3xl flex flex-col justify-center min-h-[250px]">
                            <div className="flex gap-2 mb-4 flex-wrap relative z-10">
                                <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full tracking-wider">HYBRID</span>
                                <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full tracking-wider">APP-AWARE</span>
                                <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full tracking-wider">ORCHESTRATION</span>
                            </div>
                            <h3 className="text-2xl font-black mb-2 relative z-10">SD-WAN</h3>
                            <p className="text-white/60 font-light relative z-10">Application-aware routing across hybrid networks with centralized orchestration.</p>
                        </div>

                        <div className="product-card p-8 rounded-3xl flex flex-col justify-center min-h-[250px]">
                            <div className="flex gap-2 mb-4 flex-wrap relative z-10">
                                <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full tracking-wider">FIREWALL</span>
                                <span className="text-xs font-bold px-3 py-1 bg-[#be185d]/20 text-[#f9a8d4] border border-[#be185d]/50 rounded-full tracking-wider">DDOS</span>
                                <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full tracking-wider">MONITORING</span>
                            </div>
                            <h3 className="text-2xl font-black mb-2 relative z-10">Managed Security</h3>
                            <p className="text-white/60 font-light relative z-10">Enterprise-grade firewall, DDoS mitigation, and threat monitoring — fully managed.</p>
                        </div>

                        <div className="product-card p-8 rounded-3xl flex flex-col justify-center min-h-[250px]">
                            <div className="flex gap-2 mb-4 flex-wrap relative z-10">
                                <span className="text-xs font-bold px-3 py-1 bg-orange-400/20 shadow-[0_0_10px_rgba(249,115,22,0.3)] text-orange-400 rounded-full tracking-wider border border-orange-400/30">AWS</span>
                                <span className="text-xs font-bold px-3 py-1 bg-blue-400/20 shadow-[0_0_10px_rgba(96,165,250,0.3)] text-blue-400 rounded-full tracking-wider border border-blue-400/30">AZURE</span>
                                <span className="text-xs font-bold px-3 py-1 bg-red-400/20 shadow-[0_0_10px_rgba(248,113,113,0.3)] text-red-400 rounded-full tracking-wider border border-red-400/30">GCP</span>
                                <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full tracking-wider">PEERING</span>
                            </div>
                            <h3 className="text-2xl font-black mb-2 relative z-10">Cloud Connect</h3>
                            <p className="text-white/60 font-light relative z-10">Direct on-ramp to AWS, Azure, and GCP with private peering for low-latency access.</p>
                        </div>
                    </div>
                </section>

                <div className="h-20"></div>

                {/* Section 2: Smart Ideas (Advantages) */}
                <section className="relative overflow-hidden bg-gradient-to-b from-transparent to-[#1a0b2e]" id="smart-ideas">
                    <div className="h-screen w-full flex flex-col justify-center" id="smart-ideas-container">
                        <h2 className="text-5xl md:text-8xl font-black text-center mb-10 tracking-tighter text-white/90">
                            THE ADVANTAGE
                        </h2>

                        {/* Cards Container */}
                        <div className="cards-wrapper flex flex-row items-center gap-10 px-[10vw] w-[300vw]">
                            {[{
                                title: "Live Circuit Monitoring",
                                desc: "Latency, jitter, packet loss — per circuit, in real-time. Not in a monthly PDF that arrives three weeks late."
                            }, {
                                title: "Auto-Incident Detection",
                                desc: "Circuit goes down? A ticket is created automatically with full diagnostic data — before your team notices."
                            }, {
                                title: "Self-Service Billing",
                                desc: "Download GST invoices, pay online. Your finance team never chases an account manager again."
                            }, {
                                title: "Installation Transparency",
                                desc: "Track every new connection from feasibility to go-live. Know exactly where your order stands."
                            }, {
                                title: "SLA Prediction",
                                desc: "AI early warning when your monthly SLA is at risk. We fix it before you're affected."
                            }, {
                                title: "Enterprise API",
                                desc: "Pull circuit status and usage into your own NOC via REST APIs."
                            }].map((c, i) => (
                                <div key={i} className="card-item flex-none w-[80vw] md:w-[600px] h-[450px]">
                                    <p className="text-4xl mb-8 font-bold text-white relative z-10 leading-tight">
                                        {c.title}
                                    </p>
                                    <div className="space-y-6 relative z-10">
                                        <div className="border-t border-white/20 pt-8 flex gap-4 items-start">
                                            <svg className="w-8 h-8 shrink-0 text-[#d946ef]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
                                            <p className="text-xl text-white/80 leading-relaxed font-light">{c.desc}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Spacer */}
                <div className="h-32"></div>

                {/* Section 3: Tunnel Section (Hidden in new flow, but kept for GSAP cleanup) */}
                <section id="tunnel-section" className="relative h-screen w-full overflow-hidden hidden">
                    <div id="center-star"></div>
                    <h2 id="tunnel-text"></h2>
                    <div className="tunnel-icons"></div>
                </section>

                {/* Section 4: Small Globe Stats */}
                <section id="stats-section" className="relative h-screen w-full flex flex-col items-center justify-center bg-transparent pointer-events-none">
                    <div className="z-30 flex flex-col md:flex-row gap-20 md:gap-40 w-full max-w-5xl items-center justify-between px-10 text-white font-bold opacity-0" id="stats-text">
                        <div className="text-center">
                            <div className="text-7xl text-[#d946ef] mb-2 tracking-tighter">50+</div>
                            <div className="text-lg font-normal text-gray-300">Netlayer PoPs</div>
                        </div>
                        <div className="w-64 h-64"></div>
                        <div className="text-center">
                            <div className="text-7xl text-[#f97316] mb-2 tracking-tighter">99.9%</div>
                            <div className="text-lg font-normal text-gray-300">Uptime SLA</div>
                        </div>
                    </div>
                </section>

                {/* New Customer Platform Dashboard Section */}
                <section className="relative w-full py-32 bg-[#0a0410] overflow-hidden z-20 border-t border-white/5">
                    <div className="max-w-7xl mx-auto px-6">
                        <div className="text-center mb-16 relative z-10">
                            <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">Every circuit. Every metric. One dashboard.</h2>
                            <p className="text-xl text-white/60 font-light max-w-2xl mx-auto leading-relaxed">No more calling your account manager for a status update. Monitor, pay, raise tickets — all in real-time.</p>
                        </div>

                        {/* Dashboard Mockup */}
                        <div className="portal-mockup mx-auto max-w-5xl relative z-10">
                            <div className="portal-header">
                                <div className="flex gap-2">
                                    <div className="portal-dot bg-[#ff5f56]"></div>
                                    <div className="portal-dot bg-[#ffbd2e]"></div>
                                    <div className="portal-dot bg-[#27c93f]"></div>
                                </div>
                                <div className="portal-url flex items-center gap-2">
                                    <svg className="w-3 h-3 text-white/50" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd"></path></svg>
                                    portal.netlayer.in/dashboard
                                </div>
                                <div className="w-[50px]"></div> {/* Spacer for balance */}
                            </div>
                            <div className="flex border-b border-white/5 bg-white/[0.02]">
                                <div className="p-4 font-black tracking-widest text-[#d946ef] border-r border-white/5 flex items-center gap-3">
                                    <div className="w-7 h-7 bg-gradient-to-br from-[#d946ef] to-[#4a1d6e] text-white text-sm flex items-center justify-center rounded font-bold shadow-lg shadow-[#d946ef]/20">N</div>
                                    NETLAYER
                                </div>
                                <div className="flex overflow-x-auto scx-scrollbar">
                                    <div className="px-6 py-4 border-b-2 border-[#d946ef] text-white font-semibold whitespace-nowrap bg-white/5">Dashboard</div>
                                    <div className="px-6 py-4 text-white/50 hover:text-white hover:bg-white/5 transition whitespace-nowrap cursor-pointer">Circuits</div>
                                    <div className="px-6 py-4 text-white/50 hover:text-white hover:bg-white/5 transition whitespace-nowrap cursor-pointer">Network</div>
                                    <div className="px-6 py-4 text-white/50 hover:text-white hover:bg-white/5 transition whitespace-nowrap cursor-pointer">Tickets</div>
                                    <div className="px-6 py-4 text-white/50 hover:text-white hover:bg-white/5 transition whitespace-nowrap cursor-pointer">Orders</div>
                                    <div className="px-6 py-4 text-white/50 hover:text-white hover:bg-white/5 transition whitespace-nowrap cursor-pointer">Billing</div>
                                    <div className="px-6 py-4 text-white/50 hover:text-white hover:bg-white/5 transition whitespace-nowrap cursor-pointer">Projects</div>
                                </div>
                            </div>
                            <div className="p-8 grid grid-cols-1 md:grid-cols-4 gap-6 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(to bottom, rgba(255,255,255,0.02), transparent)" }}>
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                                    <div className="text-white/50 text-xs font-semibold mb-2 uppercase tracking-wider">Active Circuits</div>
                                    <div className="text-5xl font-black">24</div>
                                </div>
                                <div className="bg-white/5 border border-green-400/20 rounded-2xl p-6 relative overflow-hidden backdrop-blur-sm">
                                    <div className="text-white/50 text-xs font-semibold mb-2 uppercase tracking-wider">Circuits Down</div>
                                    <div className="text-5xl font-black text-green-400">0</div>
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-green-400/10 blur-[30px]"></div>
                                </div>
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                                    <div className="text-white/50 text-xs font-semibold mb-2 uppercase tracking-wider">Current SLA</div>
                                    <div className="text-5xl font-black text-[#d946ef]">99.97%</div>
                                </div>
                                <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm">
                                    <div className="text-white/50 text-xs font-semibold mb-2 uppercase tracking-wider">Open Tickets</div>
                                    <div className="text-5xl font-black text-orange-400">3</div>
                                </div>

                                <div className="md:col-span-4 bg-white/5 border border-white/10 rounded-2xl p-8 backdrop-blur-sm">
                                    <div className="flex justify-between items-center mb-8">
                                        <div className="text-white/90 font-bold tracking-wide text-xl">Circuit Health</div>
                                        <div className="text-xs bg-green-500/10 text-green-400 border border-green-500/20 px-4 py-1.5 rounded-full font-bold flex items-center gap-2 tracking-wider shadow-[0_0_10px_rgba(74,222,128,0.2)]"><div className="w-2 h-2 rounded-full bg-green-400 animate-pulse border border-white/50"></div> LIVE</div>
                                    </div>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left">
                                            <thead>
                                                <tr className="text-white/30 text-xs uppercase tracking-widest border-b border-white/10">
                                                    <th className="pb-4 font-semibold w-1/3">Circuit ID</th>
                                                    <th className="pb-4 font-semibold w-1/6">Type</th>
                                                    <th className="pb-4 font-semibold w-1/4">Bandwidth</th>
                                                    <th className="pb-4 font-semibold w-1/4 text-right pr-4">Latency</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-sm">
                                                <tr className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-default">
                                                    <td className="py-5 font-mono text-[#d946ef] font-semibold text-base">MUM-BLR-ILL-001</td>
                                                    <td className="py-5"><span className="bg-white/10 px-3 py-1 rounded text-xs font-bold tracking-wide">ILL</span></td>
                                                    <td className="py-5 font-medium text-white/90">1 Gbps</td>
                                                    <td className="py-5 text-right pr-4"><span className="text-green-400 font-bold">12ms</span></td>
                                                </tr>
                                                <tr className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-default">
                                                    <td className="py-5 font-mono text-[#d946ef] font-semibold text-base">DEL-MUM-MPLS-042</td>
                                                    <td className="py-5"><span className="bg-[#f97316]/20 text-[#f97316] px-3 py-1 rounded text-xs font-bold tracking-wide">MPLS</span></td>
                                                    <td className="py-5 font-medium text-white/90">500 Mbps</td>
                                                    <td className="py-5 text-right pr-4"><span className="text-green-400 font-bold">18ms</span></td>
                                                </tr>
                                                <tr className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-default">
                                                    <td className="py-5 font-mono text-[#d946ef] font-semibold text-base">CHN-HYD-SDWAN-007</td>
                                                    <td className="py-5"><span className="bg-blue-400/20 text-blue-400 px-3 py-1 rounded text-xs font-bold tracking-wide">SD-WAN</span></td>
                                                    <td className="py-5 font-medium text-white/90">200 Mbps</td>
                                                    <td className="py-5 text-right pr-4"><span className="text-green-400 font-bold">15ms</span></td>
                                                </tr>
                                                <tr className="border-b border-white/5 hover:bg-white/5 transition-colors cursor-default">
                                                    <td className="py-5 font-mono text-[#d946ef] font-semibold text-base">BLR-PUN-ILL-015</td>
                                                    <td className="py-5"><span className="bg-white/10 px-3 py-1 rounded text-xs font-bold tracking-wide">ILL</span></td>
                                                    <td className="py-5 font-medium text-white/90">2 Gbps</td>
                                                    <td className="py-5 text-right pr-4"><span className="text-green-400 font-bold">8ms</span></td>
                                                </tr>
                                                <tr className="hover:bg-white/5 transition-colors cursor-default">
                                                    <td className="py-5 font-mono text-[#d946ef] font-semibold text-base">KOL-DEL-MPLS-033</td>
                                                    <td className="py-5"><span className="bg-[#f97316]/20 text-[#f97316] px-3 py-1 rounded text-xs font-bold tracking-wide">MPLS</span></td>
                                                    <td className="py-5 font-medium text-white/90">1 Gbps</td>
                                                    <td className="py-5 text-right pr-4"><span className="text-green-400 font-bold">22ms</span></td>
                                                </tr>
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Section 5: Get Started Form */}
                <section id="waitlist-form" className="relative py-32 w-full flex items-center justify-center bg-black z-20">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#d946ef]/10 to-transparent pointer-events-none"></div>
                    <div className="max-w-3xl w-full px-6 relative z-10">
                        <div className="text-center mb-12">
                            <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight">Ready to verify?</h2>
                            <p className="text-white/60 text-xl font-light">See what Tier-1 connectivity actually looks like. <br className="hidden md:block" />Check feasibility at your location in under 24 hours.</p>
                        </div>

                        <form className="space-y-4 max-w-2xl mx-auto">
                            <div className="flex flex-col sm:flex-row gap-4 p-2 bg-white/5 border border-white/10 rounded-[2rem] backdrop-blur-md">
                                <input type="email" className="flex-1 bg-transparent border-none rounded-full px-6 py-4 text-white focus:outline-none placeholder-white/40 text-lg" placeholder="Enter your work email" />
                                <button type="button" className="bg-white text-black font-bold text-lg rounded-full px-10 py-4 hover:bg-[#d946ef] hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(217,70,239,0.5)] whitespace-nowrap flex items-center justify-center gap-2 group">
                                    Check Feasibility
                                    <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                                </button>
                            </div>
                            <p className="text-center text-sm font-semibold text-white/40 mt-6 tracking-widest uppercase">
                                Free check <span className="text-[#d946ef]/50 mx-2">•</span> No commitment <span className="text-[#d946ef]/50 mx-2">•</span> 24h Response
                            </p>
                        </form>
                    </div>
                </section>

                {/* Footer */}
                <footer className="w-full border-t border-white/10 bg-black pt-16 pb-8 relative z-20">
                    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-b border-white/10 pb-12 mb-8">
                        <div className="max-w-sm">
                            <div className="text-3xl font-black tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">NETLAYER</div>
                            <p className="text-white/50 text-sm leading-relaxed font-light">The enterprise connectivity infrastructure company that gives you complete visibility and control over your network.</p>
                        </div>
                        <nav className="flex flex-col sm:flex-row gap-12 sm:gap-20">
                            <div>
                                <div className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Platform</div>
                                <ul className="flex flex-col gap-3 text-sm text-white/50">
                                    <li><Link to="/products" className="hover:text-[#d946ef] transition-colors">Internet Leased Line</Link></li>
                                    <li><Link to="/products" className="hover:text-[#d946ef] transition-colors">MPLS VPN</Link></li>
                                    <li><Link to="/products" className="hover:text-[#d946ef] transition-colors">SD-WAN</Link></li>
                                    <li><Link to="/products" className="hover:text-[#d946ef] transition-colors">Cloud Connect</Link></li>
                                </ul>
                            </div>
                            <div>
                                <div className="text-white font-bold mb-4 uppercase tracking-wider text-xs">Company</div>
                                <ul className="flex flex-col gap-3 text-sm text-white/50">
                                    <li><Link to="/about" className="hover:text-[#d946ef] transition-colors">About Us</Link></li>
                                    <li><Link to="/careers" className="hover:text-[#d946ef] transition-colors">Careers</Link></li>
                                    <li><Link to="/contact" className="hover:text-[#d946ef] transition-colors">Contact</Link></li>
                                    <li><Link to="/status" className="hover:text-[#d946ef] transition-colors flex gap-2 items-center"><div className="w-1.5 h-1.5 rounded-full bg-green-500"></div> Network Status</Link></li>
                                </ul>
                            </div>
                        </nav>
                    </div>
                    <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40 font-semibold tracking-wide">
                        <div>&copy; 2026 Netlayer Communications. All rights reserved.</div>
                        <div className="flex gap-6">
                            <Link to="/privacy" className="hover:text-white transition">Privacy Policy</Link>
                            <Link to="/terms" className="hover:text-white transition">Terms of Service</Link>
                            <span className="text-[#d946ef]/60">Designed by Wonder Creative Studio</span>
                        </div>
                    </div>
                </footer>
            </main>
        </>
    );
}
