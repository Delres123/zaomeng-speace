/**
 * 造梦空间 - 交互脚本
 */

document.addEventListener('DOMContentLoaded', function() {
    // ========================================
    // 导航栏滚动效果
    // ========================================
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // ========================================
    // 平滑滚动到锚点
    // ========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // 更新导航高亮
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
                
                // 关闭移动端菜单
                closeMobileMenu();
            }
        });
    });

    // ========================================
    // 移动端菜单
    // ========================================
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', function() {
            mobileMenu.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }
    
    if (mobileMenuClose && mobileMenu) {
        mobileMenuClose.addEventListener('click', closeMobileMenu);
    }
    
    // 点击遮罩关闭
    if (mobileMenu) {
        mobileMenu.querySelector('.mobile-menu-header').addEventListener('click', closeMobileMenu);
    }
    
    function closeMobileMenu() {
        if (mobileMenu) {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    // ========================================
    // 剧本筛选
    // ========================================
    const filterBtns = document.querySelectorAll('.filter-btn');
    const scriptCards = document.querySelectorAll('.script-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // 更新按钮状态
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filter = this.dataset.filter;
            
            // 筛选剧本卡片
            scriptCards.forEach(card => {
                if (filter === 'all' || card.dataset.category === filter) {
                    card.style.display = '';
                    card.classList.add('fade-in');
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // ========================================
    // 数字动画
    // ========================================
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };
    
    const animateNumbers = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.count);
                animateNumber(el, target);
                observer.unobserve(el);
            }
        });
    };
    
    const numberObserver = new IntersectionObserver(animateNumbers, observerOptions);
    
    statNumbers.forEach(num => {
        numberObserver.observe(num);
    });
    
    function animateNumber(element, target) {
        const duration = 2000;
        const start = 0;
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // 缓动函数
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const current = Math.floor(start + (target - start) * easeOutQuart);
            
            element.textContent = current.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }

    // ========================================
    // 模态框
    // ========================================
    const modal = document.getElementById('scriptModal');
    const modalOverlay = modal?.querySelector('.modal-overlay');
    const modalClose = modal?.querySelector('.modal-close');
    const previewBtns = document.querySelectorAll('.btn-preview');
    
    // 打开模态框
    previewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            
            // 获取卡片信息
            const card = this.closest('.script-card');
            const title = card.querySelector('.script-title').textContent;
            const category = card.querySelector('.script-category').textContent;
            const desc = card.querySelector('.script-desc').textContent;
            const rating = card.querySelector('.script-rating span').textContent;
            const ratingCount = card.querySelector('.rating-count').textContent;
            const price = card.querySelector('.price-current').textContent;
            const originalPrice = card.querySelector('.price-original').textContent;
            
            // 更新模态框内容
            const modalTitle = modal.querySelector('.modal-title');
            const modalCategory = modal.querySelector('.modal-category');
            const modalRating = modal.querySelector('.modal-rating');
            const modalPrice = modal.querySelector('.modal-price');
            
            if (modalTitle) modalTitle.textContent = title;
            if (modalCategory) modalCategory.textContent = category;
            if (modalRating) {
                modalRating.innerHTML = `
                    <i class="fas fa-star"></i>
                    <span>${rating}</span>
                    <span class="rating-count">${ratingCount}</span>
                `;
            }
            if (modalPrice) {
                modalPrice.innerHTML = `
                    <span class="price-current">${price}</span>
                    <span class="price-original">${originalPrice}</span>
                    <span class="price-tip">新人首单立减40元</span>
                `;
            }
            
            // 显示模态框
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });
    
    // 关闭模态框
    function closeModal() {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    if (modalOverlay) {
        modalOverlay.addEventListener('click', closeModal);
    }
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    // ESC 关闭
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
            closeMobileMenu();
        }
    });

    // ========================================
    // 滚动显示动画
    // ========================================
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.feature-card, .script-card, .partner-benefit, .about-stat-card');
        
        elements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const isVisible = rect.top < window.innerHeight - 100;
            
            if (isVisible && !el.classList.contains('visible')) {
                el.classList.add('visible');
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };
    
    // 初始化隐藏元素
    const hiddenElements = document.querySelectorAll('.feature-card, .script-card, .partner-benefit, .about-stat-card');
    hiddenElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // 初始检查

    // ========================================
    // 按钮点击效果
    // ========================================
    const allBtns = document.querySelectorAll('button');
    
    allBtns.forEach(btn => {
        btn.addEventListener('mousedown', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        btn.addEventListener('mouseup', function() {
            this.style.transform = '';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = '';
        });
    });

    // ========================================
    // 导航链接高亮更新
    // ========================================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // ========================================
    // 浮窗元素鼠标跟随
    // ========================================
    const floatElements = document.querySelectorAll('.float-element');
    
    if (floatElements.length > 0) {
        document.addEventListener('mousemove', (e) => {
            const mouseX = e.clientX / window.innerWidth;
            const mouseY = e.clientY / window.innerHeight;
            
            floatElements.forEach((el, index) => {
                const speed = (index + 1) * 0.5;
                const x = (mouseX - 0.5) * speed * 20;
                const y = (mouseY - 0.5) * speed * 20;
                el.style.transform = `translate(${x}px, ${y}px)`;
            });
        });
    }

    // ========================================
    // 打印日志
    // ========================================
    console.log('✨ 造梦空间 - 让每个人成为故事的主角');
});
