// // ============================================
// // КРИПТО-АНИМАЦИЯ ДЛЯ ГЛАВНОЙ СТРАНИЦЫ
// // Бесконечная анимация с монетами и графиками
// // ============================================

// // Ждем загрузки страницы
// document.addEventListener('DOMContentLoaded', function() {
//     initCryptoAnimation();
// });

// function initCryptoAnimation() {
//     // Создаем канвас для анимации
//     const canvas = document.createElement('canvas');
//     canvas.id = 'crypto-canvas';
//     canvas.style.cssText = `
//         position: fixed;
//         top: 0;
//         left: 0;
//         width: 100%;
//         height: 100%;
//         z-index: -1;
//         pointer-events: none;
//     `;
//     document.body.prepend(canvas);
    
//     const ctx = canvas.getContext('2d');
//     let width, height;
//     let particles = [];
//     let charts = [];
//     let coins = [];
//     let frame = 0;
    
//     // Крипто-символы
//     const cryptoSymbols = ['₿', 'Ξ', 'Ł', 'Ð', '◈', '⟠', '⟡', '🔗', '💰', '💎', '📈', '📉'];
//     const cryptoColors = [
//         '#F7931A', // Bitcoin
//         '#627EEA', // Ethereum
//         '#00FFA3', // Solana
//         '#8247E5', // Polygon
//         '#2775CA', // USDC
//         '#14B8A6'  // Tether
//     ];
    
//     // Класс для летающих монет
//     class Coin {
//         constructor() {
//             this.reset();
//         }
        
//         reset() {
//             this.x = Math.random() * width;
//             this.y = Math.random() * height;
//             this.symbol = cryptoSymbols[Math.floor(Math.random() * cryptoSymbols.length)];
//             this.size = 20 + Math.random() * 30;
//             this.speedX = (Math.random() - 0.5) * 1.5;
//             this.speedY = (Math.random() - 0.5) * 1.5;
//             this.rotation = 0;
//             this.rotationSpeed = (Math.random() - 0.5) * 0.02;
//             this.color = cryptoColors[Math.floor(Math.random() * cryptoColors.length)];
//             this.opacity = 0.1 + Math.random() * 0.2;
//             this.glow = 0;
//             this.glowSpeed = 0.02 + Math.random() * 0.03;
//         }
        
//         update() {
//             this.x += this.speedX;
//             this.y += this.speedY;
//             this.rotation += this.rotationSpeed;
            
//             // Пульсация свечения
//             this.glow += this.glowSpeed;
//             if (this.glow > 1) this.glowSpeed = -this.glowSpeed;
//             if (this.glow < 0) this.glowSpeed = Math.abs(this.glowSpeed);
            
//             // Границы
//             if (this.x < -50) this.x = width + 50;
//             if (this.x > width + 50) this.x = -50;
//             if (this.y < -50) this.y = height + 50;
//             if (this.y > height + 50) this.y = -50;
//         }
        
//         draw() {
//             ctx.save();
//             ctx.translate(this.x, this.y);
//             ctx.rotate(this.rotation);
            
//             // Свечение
//             ctx.shadowColor = this.color;
//             ctx.shadowBlur = 15 + Math.sin(this.glow * Math.PI) * 10;
            
//             // Текст
//             ctx.font = `${this.size}px 'Arial', sans-serif`;
//             ctx.fillStyle = this.color;
//             ctx.globalAlpha = this.opacity + Math.sin(this.glow * Math.PI) * 0.1;
//             ctx.textAlign = 'center';
//             ctx.textBaseline = 'middle';
//             ctx.fillText(this.symbol, 0, 0);
            
//             ctx.restore();
//         }
//     }
    
//     // Класс для графиков
//     class Chart {
//         constructor() {
//             this.x = Math.random() * width;
//             this.y = Math.random() * height;
//             this.width = 100 + Math.random() * 150;
//             this.height = 60 + Math.random() * 60;
//             this.points = [];
//             this.generatePoints();
//             this.speedX = (Math.random() - 0.5) * 0.2;
//             this.speedY = (Math.random() - 0.5) * 0.2;
//             this.color = cryptoColors[Math.floor(Math.random() * cryptoColors.length)];
//             this.opacity = 0.1 + Math.random() * 0.15;
//             this.phase = Math.random() * Math.PI * 2;
//         }
        
//         generatePoints() {
//             const numPoints = 5 + Math.floor(Math.random() * 5);
//             for (let i = 0; i <= numPoints; i++) {
//                 const t = i / numPoints;
//                 const x = t * this.width;
//                 const y = this.height / 2 + Math.sin(t * Math.PI * 4 + this.phase) * (this.height / 3);
//                 this.points.push({ x, y });
//             }
//         }
        
//         update() {
//             this.x += this.speedX;
//             this.y += this.speedY;
//             this.phase += 0.01;
            
//             // Обновляем точки для анимации графика
//             this.points = [];
//             const numPoints = 10;
//             for (let i = 0; i <= numPoints; i++) {
//                 const t = i / numPoints;
//                 const x = t * this.width;
//                 const y = this.height / 2 + 
//                          Math.sin(t * Math.PI * 4 + this.phase) * (this.height / 3) +
//                          Math.cos(t * Math.PI * 2 + this.phase * 2) * (this.height / 5);
//                 this.points.push({ x, y });
//             }
            
//             // Границы
//             if (this.x < -this.width) this.x = width + this.width;
//             if (this.x > width + this.width) this.x = -this.width;
//             if (this.y < -this.height) this.y = height + this.height;
//             if (this.y > height + this.height) this.y = -this.height;
//         }
        
//         draw() {
//             ctx.save();
//             ctx.translate(this.x, this.y);
            
//             ctx.beginPath();
//             ctx.moveTo(this.points[0].x, this.points[0].y);
            
//             for (let i = 1; i < this.points.length; i++) {
//                 ctx.lineTo(this.points[i].x, this.points[i].y);
//             }
            
//             ctx.strokeStyle = this.color;
//             ctx.lineWidth = 2;
//             ctx.globalAlpha = this.opacity;
//             ctx.shadowColor = this.color;
//             ctx.shadowBlur = 10;
//             ctx.stroke();
            
//             // Точки на графике
//             this.points.forEach(point => {
//                 ctx.beginPath();
//                 ctx.arc(point.x, point.y, 3, 0, Math.PI * 2);
//                 ctx.fillStyle = this.color;
//                 ctx.globalAlpha = this.opacity * 1.5;
//                 ctx.fill();
//             });
            
//             ctx.restore();
//         }
//     }
    
//     // Класс для светящихся частиц
//     class Particle {
//         constructor() {
//             this.x = Math.random() * width;
//             this.y = Math.random() * height;
//             this.size = 2 + Math.random() * 3;
//             this.speedX = (Math.random() - 0.5) * 0.5;
//             this.speedY = (Math.random() - 0.5) * 0.5;
//             this.color = cryptoColors[Math.floor(Math.random() * cryptoColors.length)];
//             this.opacity = 0.3 + Math.random() * 0.5;
//             this.life = 1;
//             this.decay = 0.001 + Math.random() * 0.003;
//         }
        
//         update() {
//             this.x += this.speedX;
//             this.y += this.speedY;
//             this.life -= this.decay;
            
//             return this.life > 0;
//         }
        
//         draw() {
//             ctx.save();
//             ctx.globalAlpha = this.opacity * this.life;
//             ctx.shadowColor = this.color;
//             ctx.shadowBlur = 10;
//             ctx.fillStyle = this.color;
//             ctx.beginPath();
//             ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
//             ctx.fill();
//             ctx.restore();
//         }
//     }
    
//     // Инициализация
//     function init() {
//         // Создаем монеты
//         for (let i = 0; i < 15; i++) {
//             coins.push(new Coin());
//         }
        
//         // Создаем графики
//         for (let i = 0; i < 8; i++) {
//             charts.push(new Chart());
//         }
        
//         // Запускаем анимацию
//         animate();
//     }
    
//     // Анимация
//     function animate() {
//         ctx.clearRect(0, 0, width, height);
        
//         // Обновляем и рисуем монеты
//         coins.forEach(coin => {
//             coin.update();
//             coin.draw();
//         });
        
//         // Обновляем и рисуем графики
//         charts.forEach(chart => {
//             chart.update();
//             chart.draw();
//         });
        
//         // Создаем новые частицы
//         if (Math.random() < 0.3) {
//             for (let i = 0; i < 3; i++) {
//                 particles.push(new Particle());
//             }
//         }
        
//         // Обновляем и рисуем частицы
//         particles = particles.filter(particle => {
//             if (particle.update()) {
//                 particle.draw();
//                 return true;
//             }
//             return false;
//         });
        
//         // Рисуем дополнительные элементы
//         drawGrid();
//         drawStats();
        
//         frame++;
//         requestAnimationFrame(animate);
//     }
    
//     // Сетка как фон
//     function drawGrid() {
//         ctx.save();
//         ctx.strokeStyle = '#627EEA';
//         ctx.lineWidth = 0.5;
//         ctx.globalAlpha = 0.1;
        
//         const gridSize = 50;
//         const offset = frame * 0.5;
        
//         // Вертикальные линии
//         for (let x = offset % gridSize; x < width; x += gridSize) {
//             ctx.beginPath();
//             ctx.moveTo(x, 0);
//             ctx.lineTo(x, height);
//             ctx.stroke();
//         }
        
//         // Горизонтальные линии
//         for (let y = offset % gridSize; y < height; y += gridSize) {
//             ctx.beginPath();
//             ctx.moveTo(0, y);
//             ctx.lineTo(width, y);
//             ctx.stroke();
//         }
        
//         ctx.restore();
//     }
    
//     // Крипто-статистика (плавающие цифры)
//     function drawStats() {
//         ctx.save();
//         ctx.font = '12px monospace';
//         ctx.globalAlpha = 0.15;
        
//         const stats = [
//             'BTC $67,432',
//             'ETH $3,456',
//             'SOL $145',
//             'BNB $432',
//             'XRP $0.78',
//             'ADA $0.45'
//         ];
        
//         stats.forEach((stat, index) => {
//             const y = 50 + index * 30;
//             const x = width - 120 + Math.sin(frame * 0.02 + index) * 5;
            
//             ctx.fillStyle = cryptoColors[index % cryptoColors.length];
//             ctx.fillText(stat, x, y);
//         });
        
//         ctx.restore();
//     }
    
//     // Обработка ресайза
//     function resize() {
//         width = window.innerWidth;
//         height = window.innerHeight;
//         canvas.width = width;
//         canvas.height = height;
        
//         // Перемещаем объекты в новые границы
//         coins.forEach(coin => {
//             coin.x = Math.min(coin.x, width);
//             coin.y = Math.min(coin.y, height);
//         });
        
//         charts.forEach(chart => {
//             chart.x = Math.min(chart.x, width);
//             chart.y = Math.min(chart.y, height);
//         });
//     }
    
//     // Добавляем стили для контента поверх анимации
//     function addStyles() {
//         const style = document.createElement('style');
//         style.textContent = `
//             body {
//                 position: relative;
//                 background: transparent !important;
//             }
            
//             .header, .cart-icon-container {
//                 position: relative;
//                 z-index: 1;
//                 background: rgba(255, 255, 255, 0.9);
//                 backdrop-filter: blur(5px);
//                 border: 1px solid rgba(98, 126, 234, 0.2);
//                 box-shadow: 0 8px 32px rgba(31, 38, 135, 0.15);
//             }
            
//             .product-card {
//                 background: rgba(255, 255, 255, 0.95) !important;
//                 backdrop-filter: blur(10px);
//                 border: 1px solid rgba(98, 126, 234, 0.3);
//                 transition: all 0.3s ease;
//             }
            
//             .product-card:hover {
//                 transform: translateY(-10px) scale(1.02);
//                 border-color: #627EEA;
//                 box-shadow: 0 20px 40px rgba(98, 126, 234, 0.3);
//             }
            
//             .circle {
//                 background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//                 animation: pulse 2s infinite;
//             }
            
//             @keyframes pulse {
//                 0% { transform: scale(1); }
//                 50% { transform: scale(1.1); }
//                 100% { transform: scale(1); }
//             }
            
//             .add-button {
//                 background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
//                 transition: all 0.3s ease;
//             }
            
//             .add-button:hover {
//                 transform: scale(1.05);
//                 box-shadow: 0 10px 20px rgba(102, 126, 234, 0.4);
//             }
            
//             /* Крипто-стили для кнопок */
//             .venmo-button {
//                 background: linear-gradient(135deg, #F7931A 0%, #FFD700 100%) !important;
//             }
            
//             .blik-button {
//                 background: linear-gradient(135deg, #627EEA 0%, #4B0082 100%) !important;
//             }
            
//             .plink-button {
//                 background: linear-gradient(135deg, #00FFA3 0%, #14B8A6 100%) !important;
//             }
//         `;
//         document.head.appendChild(style);
//     }
    
//     // Запуск
//     window.addEventListener('resize', resize);
//     resize();
//     addStyles();
//     init();
// }