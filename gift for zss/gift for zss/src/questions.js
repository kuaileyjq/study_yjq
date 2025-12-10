// 问题数据结构
const gameData = {
    totalLevels: 5,
    levels: [
        {
            id: 1,
            question: "你还记得我们第一次见面是什么时候吗？",
            effect: "heartAnimation", // 效果类型
            options: [
                {
                    text: "2022年6月15日",
                    hint: "不对哦，再想想~",
                    nextLevel: 2,
                    correct: false
                },
                {
                    text: "2023年3月20日",
                    hint: "没错！那天阳光很好~",
                    nextLevel: 2,
                    correct: true,
                    score: 10
                },
                {
                    text: "我忘了...",
                    hint: "哼！这都能忘？",
                    nextLevel: 1, // 留在当前关卡
                    correct: false
                }
            ],
            hint: "想想那个春天...",
            score: 0
        },
        {
            id: 2,
            question: "你最喜欢我哪一点呢？",
            effect: "sparkles",
            options: [
                {
                    text: "温柔善良",
                    hint: "谢谢~不过还有更特别的吗？",
                    nextLevel: 3,
                    correct: true,
                    score: 10
                },
                {
                    text: "全部！",
                    hint: "哇！真会说话！",
                    nextLevel: 4, // 跳级到第4关
                    correct: true,
                    score: 20
                },
                {
                    text: "有时候有点笨",
                    hint: "嗯？你再说一遍？",
                    nextLevel: 2,
                    correct: false
                }
            ],
            hint: "要诚实的回答哦~",
            score: 0
        },
        {
            id: 3,
            question: "我们第一次约会去了哪里？",
            effect: "floatingHearts",
            options: [
                {
                    text: "电影院",
                    hint: "那是第二次约会啦",
                    nextLevel: 3,
                    correct: false
                },
                {
                    text: "咖啡厅",
                    hint: "聪明！你还记得我点的什么吗？",
                    nextLevel: 4,
                    correct: true,
                    score: 15
                },
                {
                    text: "公园",
                    hint: "不对哦，再回忆一下",
                    nextLevel: 3,
                    correct: false
                }
            ],
            hint: "一个很温馨的地方",
            score: 0
        },
        {
            id: 4,
            question: "如果给你一个愿望，你现在最想做什么？",
            effect: "stars",
            options: [
                {
                    text: "环游世界",
                    hint: "以后我陪你去！",
                    nextLevel: 5,
                    correct: true,
                    score: 15
                },
                {
                    text: "吃遍所有美食",
                    hint: "小吃货，我陪你！",
                    nextLevel: 5,
                    correct: true,
                    score: 10
                },
                {
                    text: "马上见到你",
                    hint: "❤️ 我也好想你 ❤️",
                    nextLevel: 6, // 特殊结局
                    correct: true,
                    score: 30
                }
            ],
            hint: "遵从内心的想法",
            score: 0
        },
        {
            id: 5,
            question: "最后一个问题：你爱我吗？",
            effect: "fireworks",
            options: [
                {
                    text: "当然爱！",
                    hint: "❤️",
                    nextLevel: 6,
                    correct: true,
                    score: 20
                },
                {
                    text: "超级爱！",
                    hint: "❤️❤️",
                    nextLevel: 6,
                    correct: true,
                    score: 25
                },
                {
                    text: "比爱还要多！",
                    hint: "❤️❤️❤️",
                    nextLevel: 7, // 完美结局
                    correct: true,
                    score: 50
                }
            ],
            hint: "要大声说出来哦~",
            score: 0
        }
    ],
    endings: [
        {
            id: 6,
            type: "good",
            title: "谢谢你完成这个游戏！",
            message: "和你在一起的每一天都是那么美好，\n感谢你出现在我的生命中。\n希望未来的每一天，都有你相伴。",
            letter: "亲爱的，\n\n这个游戏虽然简单，但每一道题都是我们共同的回忆。\n谢谢你愿意陪我走过这段旅程。\n\n我想告诉你：\n你是我生命中最美的意外，\n最珍贵的礼物。\n\n无论未来怎样，\n我都想牵着你的手，\n一起走过春夏秋冬。\n\n永远爱你的"
        },
        {
            id: 7,
            type: "perfect",
            title: "🎊 完美结局！ 🎊",
            message: "哇！你拿到了所有的心！\n这证明你真的非常了解我，也非常爱我！",
            letter: "给最爱的你：\n\n看到你完美通关，我真的好开心！\n这说明你不仅记得我们所有的美好回忆，\n还深深地爱着我。\n\n和你在一起的时光，\n是我生命中最快乐的时光。\n你的笑容是我每天的动力，\n你的温柔是我最温暖的港湾。\n\n我承诺：\n未来的日子里，\n我会更加珍惜你，\n疼爱你，\n守护你。\n\n谢谢你选择我，\n谢谢你爱我。\n\n永远永远爱你的"
        }
    ]
};

// 特殊效果函数
const effects = {
    heartAnimation: function(container) {
        container.innerHTML = '';
        for (let i = 0; i < 5; i++) {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'absolute';
            heart.style.fontSize = Math.random() * 30 + 20 + 'px';
            heart.style.left = Math.random() * 80 + 10 + '%';
            heart.style.animation = `floatUp ${Math.random() * 2 + 3}s ease-in-out infinite`;
            heart.style.animationDelay = i * 0.5 + 's';
            container.appendChild(heart);
        }

        // 添加CSS动画
        const style = document.createElement('style');
        style.textContent = `
            @keyframes floatUp {
                0% { transform: translateY(100px) rotate(0deg); opacity: 0; }
                50% { opacity: 1; }
                100% { transform: translateY(-50px) rotate(360deg); opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    },

    sparkles: function(container) {
        container.innerHTML = '';
        container.style.background = 'radial-gradient(circle, #fff0, #fff8)';
        for (let i = 0; i < 20; i++) {
            const sparkle = document.createElement('div');
            sparkle.style.position = 'absolute';
            sparkle.style.width = '4px';
            sparkle.style.height = '4px';
            sparkle.style.background = 'white';
            sparkle.style.borderRadius = '50%';
            sparkle.style.boxShadow = '0 0 10px 2px gold';
            sparkle.style.left = Math.random() * 100 + '%';
            sparkle.style.top = Math.random() * 100 + '%';
            sparkle.style.animation = `sparkle ${Math.random() * 1 + 1}s infinite alternate`;
            container.appendChild(sparkle);
        }

        const style = document.createElement('style');
        style.textContent = `
            @keyframes sparkle {
                0% { transform: scale(0.5); opacity: 0.3; }
                100% { transform: scale(1.5); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    },

    floatingHearts: function(container) {
        container.innerHTML = '';
        const heart = document.createElement('div');
        heart.innerHTML = '💖';
        heart.style.fontSize = '80px';
        heart.style.animation = 'float 3s ease-in-out infinite';
        container.appendChild(heart);

        const style = document.createElement('style');
        style.textContent = `
            @keyframes float {
                0%, 100% { transform: translateY(0px) rotate(0deg); }
                50% { transform: translateY(-20px) rotate(10deg); }
            }
        `;
        document.head.appendChild(style);
    },

    stars: function(container) {
        container.innerHTML = '';
        container.style.background = 'linear-gradient(45deg, #000428, #004e92)';
        for (let i = 0; i < 50; i++) {
            const star = document.createElement('div');
            star.style.position = 'absolute';
            star.style.width = Math.random() * 3 + 1 + 'px';
            star.style.height = star.style.width;
            star.style.background = 'white';
            star.style.borderRadius = '50%';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animation = `twinkle ${Math.random() * 3 + 2}s infinite`;
            star.style.animationDelay = Math.random() * 2 + 's';
            container.appendChild(star);
        }

        const style = document.createElement('style');
        style.textContent = `
            @keyframes twinkle {
                0%, 100% { opacity: 0.2; }
                50% { opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    },

    fireworks: function(container) {
        container.innerHTML = '';
        container.style.background = '#000';

        // 创建多个烟花
        for (let i = 0; i < 3; i++) {
            setTimeout(() => {
                createFirework(container);
            }, i * 500);
        }

        function createFirework(container) {
            const centerX = Math.random() * 80 + 10;
            const centerY = Math.random() * 80 + 10;

            // 烟花上升轨迹
            const trail = document.createElement('div');
            trail.style.position = 'absolute';
            trail.style.width = '2px';
            trail.style.height = '2px';
            trail.style.background = '#fff';
            trail.style.left = centerX + '%';
            trail.style.bottom = '10%';
            trail.style.boxShadow = '0 0 10px #fff';
            container.appendChild(trail);

            // 上升动画
            let height = 10;
            const riseInterval = setInterval(() => {
                height += 5;
                trail.style.bottom = height + '%';
                if (height >= centerY) {
                    clearInterval(riseInterval);
                    trail.remove();
                    explode(centerX, centerY);
                }
            }, 20);

            function explode(x, y) {
                const colors = ['#ff4d7e', '#36d1dc', '#5b86e5', '#ffd166', '#06d6a0'];
                for (let i = 0; i < 50; i++) {
                    const particle = document.createElement('div');
                    const color = colors[Math.floor(Math.random() * colors.length)];
                    particle.style.position = 'absolute';
                    particle.style.width = '4px';
                    particle.style.height = '4px';
                    particle.style.background = color;
                    particle.style.borderRadius = '50%';
                    particle.style.left = x + '%';
                    particle.style.top = y + '%';
                    particle.style.boxShadow = `0 0 10px ${color}`;

                    const angle = Math.random() * Math.PI * 2;
                    const speed = Math.random() * 3 + 2;
                    const vx = Math.cos(angle) * speed;
                    const vy = Math.sin(angle) * speed;

                    container.appendChild(particle);

                    let posX = 0, posY = 0;
                    const particleInterval = setInterval(() => {
                        posX += vx;
                        posY += vy;
                        particle.style.left = `calc(${x}% + ${posX}px)`;
                        particle.style.top = `calc(${y}% + ${posY}px)`;
                        particle.style.opacity = 1 - (Math.sqrt(posX*posX + posY*posY) / 100);

                        if (Math.sqrt(posX*posX + posY*posY) > 100) {
                            clearInterval(particleInterval);
                            particle.remove();
                        }
                    }, 20);
                }
            }
        }
    }
};
