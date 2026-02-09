// Animation Controllers

// Intersection Observer for scroll animations
const observeElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe all elements with animate-on-scroll class
    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        observer.observe(el);
    });
};

// Initialize animations when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeElements);
} else {
    observeElements();
}

// Order Status Animation Controller
const OrderStatusAnimation = {
    stages: [
        { id: 1, name: 'Order Confirmed', icon: '✓', duration: 0 },
        { id: 2, name: 'Baking', icon: '🔥', duration: 3000 },
        { id: 3, name: 'Packed', icon: '📦', duration: 2000 },
        { id: 4, name: 'Out for Delivery', icon: '🚚', duration: 2000 },
        { id: 5, name: 'Delivered', icon: '🎉', duration: 1000 }
    ],

    currentStage: 0,

    init() {
        this.renderTimeline();
        this.startAnimation();
    },

    renderTimeline() {
        const container = document.getElementById('order-timeline');
        if (!container) return;

        let html = '<div class="timeline">';

        this.stages.forEach((stage, index) => {
            html += `
        <div class="timeline-item" data-stage="${stage.id}">
          <div class="timeline-icon">
            <span class="stage-icon">${stage.icon}</span>
          </div>
          <div class="timeline-content">
            <h4>${stage.name}</h4>
            <p class="stage-time" id="stage-time-${stage.id}"></p>
          </div>
        </div>
      `;

            if (index < this.stages.length - 1) {
                html += '<div class="timeline-connector"></div>';
            }
        });

        html += '</div>';
        container.innerHTML = html;
    },

    startAnimation() {
        this.activateStage(0);
    },

    activateStage(index) {
        if (index >= this.stages.length) return;

        const stage = this.stages[index];
        const stageElement = document.querySelector(`[data-stage="${stage.id}"]`);
        const timeElement = document.getElementById(`stage-time-${stage.id}`);

        if (stageElement) {
            stageElement.classList.add('active');

            // Update time
            const now = new Date();
            timeElement.textContent = now.toLocaleTimeString('en-IN', {
                hour: '2-digit',
                minute: '2-digit'
            });

            // Mark as completed after a moment
            setTimeout(() => {
                stageElement.classList.add('completed');
                stageElement.classList.remove('active');

                // Move to next stage
                if (index < this.stages.length - 1) {
                    setTimeout(() => {
                        this.activateStage(index + 1);
                    }, 500);
                }
            }, stage.duration);
        }
    }
};

// Stagger animation for product cards
const staggerProductCards = () => {
    const cards = document.querySelectorAll('.product-card');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
    });
};

// Smooth scroll to section
const scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
};
