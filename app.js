document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');

    mobileMenuBtn.addEventListener('click', () => {
        mobileNav.classList.toggle('open');
        const icon = mobileMenuBtn.querySelector('i');
        if (mobileNav.classList.contains('open')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // Close mobile nav when clicking a link
    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileNav.classList.remove('open');
            mobileMenuBtn.querySelector('i').className = 'fa-solid fa-bars';
        });
    });

    // 2. Animated Counter for Stats
    const stats = document.querySelectorAll('.stat-number');
    const speed = 150; // lower number = faster count

    const startCounters = () => {
        stats.forEach(counter => {
            const updateCount = () => {
                const target = parseFloat(counter.getAttribute('data-target'));
                const count = parseFloat(counter.innerText);
                
                // Check if target is float or int
                const isFloat = target % 1 !== 0;
                
                let increment;
                if (isFloat) {
                    increment = target / speed;
                } else {
                    increment = Math.ceil(target / speed);
                }

                if (count < target) {
                    if (isFloat) {
                        counter.innerText = (count + increment).toFixed(1);
                    } else {
                        counter.innerText = count + increment;
                    }
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Trigger counters on load
    startCounters();

    // 3. Interactive Download Simulator
    const urlInput = document.getElementById('demoUrlInput');
    const startBtn = document.getElementById('demoStartBtn');
    const tasksList = document.getElementById('demoTasksList');
    const emptyState = document.getElementById('emptyState');

    let taskCounter = 0;

    startBtn.addEventListener('click', () => {
        const urlValue = urlInput.value.trim();
        if (!urlValue) {
            alert('Please enter or paste a valid link first!');
            return;
        }

        // Hide empty state if visible
        if (emptyState) {
            emptyState.style.display = 'none';
        }

        taskCounter++;
        createMockTask(urlValue, taskCounter);
    });

    function getPlatformDetails(url) {
        const lowercaseUrl = url.toLowerCase();
        if (lowercaseUrl.includes('youtube.com') || lowercaseUrl.includes('youtu.be')) {
            return { icon: 'fa-brands fa-youtube', colorClass: 'yt', name: 'YouTube Video' };
        } else if (lowercaseUrl.includes('facebook.com') || lowercaseUrl.includes('fb.watch')) {
            return { icon: 'fa-brands fa-facebook', colorClass: 'fb', name: 'Facebook Video' };
        } else if (lowercaseUrl.includes('tiktok.com')) {
            return { icon: 'fa-brands fa-tiktok', colorClass: 'tt', name: 'TikTok Video' };
        } else if (lowercaseUrl.includes('instagram.com')) {
            return { icon: 'fa-brands fa-instagram', colorClass: 'ig', name: 'Instagram Reel' };
        } else {
            return { icon: 'fa-solid fa-video', colorClass: 'generic', name: 'Web Media Link' };
        }
    }

    function createMockTask(url, id) {
        const platform = getPlatformDetails(url);
        const taskName = `${platform.name} #${id} (${new URL(url).hostname || 'stream-source'}).mp4`;
        const totalSize = (Math.random() * 80 + 10).toFixed(1); // Size in MB between 10 and 90

        const taskElement = document.createElement('div');
        taskElement.className = 'mock-task active';
        taskElement.id = `task-${id}`;
        
        taskElement.innerHTML = `
            <i class="${platform.icon} platform-icon ${platform.colorClass}"></i>
            <div class="task-details">
                <span class="task-name">${taskName}</span>
                <div class="progress-track">
                    <div class="progress-bar-fill" id="fill-${id}" style="width: 0%;"></div>
                </div>
                <div class="task-meta">
                    <span id="percent-${id}">0% Complete</span>
                    <span id="speed-${id}">0 MB/s</span>
                </div>
            </div>
        `;

        // Insert at the top of the tasks list
        tasksList.insertBefore(taskElement, tasksList.firstChild);

        // Animate progress bar simulation
        let progress = 0;
        const fillBar = document.getElementById(`fill-${id}`);
        const percentText = document.getElementById(`percent-${id}`);
        const speedText = document.getElementById(`speed-${id}`);

        const interval = setInterval(() => {
            const progressStep = Math.floor(Math.random() * 8) + 2; // Random step between 2% and 10%
            progress += progressStep;

            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
                fillBar.style.width = '100%';
                fillBar.className = 'progress-bar-fill success';
                percentText.innerText = 'Finished';
                percentText.className = 'text-success';
                speedText.innerText = `${totalSize} MB`;
                taskElement.classList.remove('active');
            } else {
                fillBar.style.width = `${progress}%`;
                percentText.innerText = `${progress}% Complete`;
                const speedVal = (Math.random() * 15 + 5).toFixed(1); // Speed between 5MB/s and 20MB/s
                speedText.innerText = `${speedVal} MB/s`;
            }
        }, 300);
    }
});
