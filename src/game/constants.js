// Game Constants
export const PHYSICS = {
    gravity: 0.4, // Matched with trajectory prediction
    friction: 0.99,
    groundFriction: 0.8, // Added for ground contact
    groundBounceDamping: 0.5 // Added for ground bouncing
};

// Level themes with different backgrounds and atmospheres
export const LEVELS = [
    {
        name: "Level 1: First Shot",
        theme: "morning",
        bgGradient: "from-sky-300 via-emerald-200 to-emerald-400",
        structures: [
            { x: 600, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' }
        ],
        pigs: [
            { x: 620, y: 300, width: 30, height: 30, color: '#90EE90', type: 'pig' }
        ]
    },
    {
        name: "Level 2: Simple Stack",
        theme: "sunset",
        bgGradient: "from-purple-400 via-pink-300 to-orange-200",
        structures: [
            { x: 600, y: 350, width: 20, height: 50, color: '#8B4513', type: 'dynamic' },
            { x: 600, y: 300, width: 50, height: 20, color: '#8B4513', type: 'dynamic' }
        ],
        pigs: [
            { x: 615, y: 270, width: 30, height: 30, color: '#90EE90', type: 'pig' }
        ]
    },
    {
        name: "Level 3: Two Targets",
        theme: "morning",
        bgGradient: "from-sky-300 via-emerald-200 to-emerald-400",
        structures: [
            { x: 550, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' },
            { x: 650, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' }
        ],
        pigs: [
            { x: 570, y: 320, width: 30, height: 30, color: '#90EE90', type: 'pig' },
            { x: 670, y: 320, width: 30, height: 30, color: '#90EE90', type: 'pig' }
        ]
    },
    {
        name: "Level 4: Small Roof",
        theme: "storm",
        bgGradient: "from-slate-600 via-slate-500 to-slate-400",
        structures: [
            { x: 600, y: 350, width: 20, height: 50, color: '#8B4513', type: 'dynamic' },
            { x: 580, y: 300, width: 60, height: 20, color: '#8B4513', type: 'dynamic' }
        ],
        pigs: [
            { x: 600, y: 270, width: 30, height: 30, color: '#90EE90', type: 'pig' }
        ]
    },
    {
        name: "Level 5: Simple Bridge",
        theme: "sunset",
        bgGradient: "from-purple-400 via-pink-300 to-orange-200",
        structures: [
            { x: 500, y: 350, width: 100, height: 20, color: '#8B4513', type: 'dynamic' }
        ],
        pigs: [
            { x: 550, y: 320, width: 30, height: 30, color: '#90EE90', type: 'pig' }
        ]
    },
    {
        name: "Level 6: Double Stack",
        theme: "morning",
        bgGradient: "from-sky-300 via-emerald-200 to-emerald-400",
        structures: [
            { x: 600, y: 350, width: 20, height: 50, color: '#8B4513', type: 'dynamic' },
            { x: 600, y: 300, width: 20, height: 50, color: '#8B4513', type: 'dynamic' }
        ],
        pigs: [
            { x: 600, y: 270, width: 30, height: 30, color: '#90EE90', type: 'pig' },
            { x: 600, y: 240, width: 30, height: 30, color: '#90EE90', type: 'pig' }
        ]
    },
    {
        name: "Level 7: Small Fort",
        theme: "storm",
        bgGradient: "from-slate-600 via-slate-500 to-slate-400",
        structures: [
            { x: 550, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' },
            { x: 650, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' },
            { x: 550, y: 290, width: 120, height: 20, color: '#8B4513', type: 'dynamic' }
        ],
        pigs: [
            { x: 600, y: 260, width: 30, height: 30, color: '#90EE90', type: 'pig' }
        ]
    },
    {
        name: "Level 8: Triple Threat",
        theme: "sunset",
        bgGradient: "from-purple-400 via-pink-300 to-orange-200",
        structures: [
            { x: 500, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' },
            { x: 600, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' },
            { x: 700, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' }
        ],
        pigs: [
            { x: 520, y: 320, width: 30, height: 30, color: '#90EE90', type: 'pig' },
            { x: 620, y: 320, width: 30, height: 30, color: '#90EE90', type: 'pig' },
            { x: 720, y: 320, width: 30, height: 30, color: '#90EE90', type: 'pig' }
        ]
    },
    {
        name: "Level 9: Covered Pig",
        theme: "morning",
        bgGradient: "from-sky-300 via-emerald-200 to-emerald-400",
        structures: [
            { x: 580, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' },
            { x: 620, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' },
            { x: 580, y: 290, width: 60, height: 20, color: '#8B4513', type: 'dynamic' }
        ],
        pigs: [
            { x: 600, y: 260, width: 30, height: 30, color: '#90EE90', type: 'pig' }
        ]
    },
    {
        name: "Level 10: The Gauntlet",
        theme: "storm",
        bgGradient: "from-slate-600 via-slate-500 to-slate-400",
        structures: [
            { x: 500, y: 350, width: 20, height: 100, color: '#8B4513', type: 'dynamic' },
            { x: 550, y: 300, width: 20, height: 100, color: '#8B4513', type: 'dynamic' },
            { x: 600, y: 250, width: 20, height: 100, color: '#8B4513', type: 'dynamic' },
            { x: 650, y: 200, width: 20, height: 100, color: '#8B4513', type: 'dynamic' },
            { x: 525, y: 300, width: 50, height: 20, color: '#8B4513', type: 'dynamic' },
            { x: 575, y: 250, width: 50, height: 20, color: '#8B4513', type: 'dynamic' },
            { x: 625, y: 200, width: 50, height: 20, color: '#8B4513', type: 'dynamic' }
        ],
        pigs: [
            { x: 525, y: 270, width: 30, height: 30, color: '#90EE90', type: 'pig' },
            { x: 575, y: 220, width: 30, height: 30, color: '#90EE90', type: 'pig' },
            { x: 625, y: 170, width: 30, height: 30, color: '#90EE90', type: 'pig' },
            { x: 675, y: 120, width: 30, height: 30, color: '#90EE90', type: 'pig' }
        ]
    }
];

for (let i = 4; i <= 10; i++) {
    let levelConfig = {};
    switch (i) {
        case 4:
            levelConfig = {
                name: "Simple Structure",
                theme: "morning",
                bgGradient: "from-sky-300 via-emerald-200 to-emerald-400",
                structures: [
                    { x: 600, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' },
                    { x: 650, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' },
                    { x: 625, y: 310, width: 70, height: 20, color: '#8B4513', type: 'dynamic' }
                ],
                pigs: [
                    { x: 625, y: 280, width: 30, height: 30, color: '#90EE90', type: 'pig' }
                ]
            };
            break;
        case 5:
            levelConfig = {
                name: "Two Pigs, One Wall",
                theme: "sunset",
                bgGradient: "from-purple-400 via-pink-300 to-orange-200",
                structures: [
                    { x: 600, y: 300, width: 20, height: 150, color: '#8B4513', type: 'dynamic' }
                ],
                pigs: [
                    { x: 570, y: 250, width: 30, height: 30, color: '#90EE90', type: 'pig' },
                    { x: 630, y: 250, width: 30, height: 30, color: '#90EE90', type: 'pig' }
                ]
            };
            break;
        case 6:
            levelConfig = {
                name: "Small Tower",
                theme: "morning",
                bgGradient: "from-sky-300 via-emerald-200 to-emerald-400",
                structures: [
                    { x: 600, y: 350, width: 20, height: 50, color: '#8B4513', type: 'dynamic' },
                    { x: 600, y: 300, width: 50, height: 20, color: '#8B4513', type: 'dynamic' },
                    { x: 630, y: 250, width: 20, height: 50, color: '#8B4513', type: 'dynamic' }
                ],
                pigs: [
                    { x: 615, y: 220, width: 30, height: 30, color: '#90EE90', type: 'pig' }
                ]
            };
            break;
        case 7:
            levelConfig = {
                name: "Bridge Challenge",
                theme: "sunset",
                bgGradient: "from-purple-400 via-pink-300 to-orange-200",
                structures: [
                    { x: 500, y: 350, width: 100, height: 20, color: '#8B4513', type: 'dynamic' },
                    { x: 650, y: 350, width: 100, height: 20, color: '#8B4513', type: 'dynamic' }
                ],
                pigs: [
                    { x: 550, y: 320, width: 30, height: 30, color: '#90EE90', type: 'pig' },
                    { x: 700, y: 320, width: 30, height: 30, color: '#90EE90', type: 'pig' }
                ]
            };
            break;
        case 8:
            levelConfig = {
                name: "Stacked Pigs",
                theme: "storm",
                bgGradient: "from-slate-600 via-slate-500 to-slate-400",
                structures: [
                    { x: 600, y: 350, width: 20, height: 100, color: '#8B4513', type: 'dynamic' }
                ],
                pigs: [
                    { x: 600, y: 320, width: 30, height: 30, color: '#90EE90', type: 'pig' },
                    { x: 600, y: 290, width: 30, height: 30, color: '#90EE90', type: 'pig' }
                ]
            };
            break;
        case 9:
            levelConfig = {
                name: "Small Fort",
                theme: "morning",
                bgGradient: "from-sky-300 via-emerald-200 to-emerald-400",
                structures: [
                    { x: 550, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' },
                    { x: 650, y: 350, width: 20, height: 80, color: '#8B4513', type: 'dynamic' },
                    { x: 550, y: 290, width: 120, height: 20, color: '#8B4513', type: 'dynamic' }
                ],
                pigs: [
                    { x: 600, y: 260, width: 30, height: 30, color: '#90EE90', type: 'pig' }
                ]
            };
            break;
        case 10:
            levelConfig = {
                name: "Final Challenge",
                theme: "storm",
                bgGradient: "from-slate-600 via-slate-500 to-slate-400",
                structures: [
                    { x: 500, y: 350, width: 20, height: 100, color: '#8B4513', type: 'dynamic' },
                    { x: 600, y: 350, width: 20, height: 100, color: '#8B4513', type: 'dynamic' },
                    { x: 550, y: 300, width: 100, height: 20, color: '#8B4513', type: 'dynamic' },
                    { x: 550, y: 200, width: 20, height: 50, color: '#8B4513', type: 'dynamic' }
                ],
                pigs: [
                    { x: 550, y: 170, width: 30, height: 30, color: '#90EE90', type: 'pig' },
                    { x: 520, y: 320, width: 30, height: 30, color: '#90EE90', type: 'pig' },
                    { x: 580, y: 320, width: 30, height: 30, color: '#90EE90', type: 'pig' }
                ]
            };
            break;
    }
    LEVELS.push(levelConfig);
}

// Floating nature elements for each theme
export const FLOATING_ELEMENTS = {
    morning: [
        { type: 'leaf', emoji: '🍃', color: '#22c55e' },
        { type: 'flower', emoji: '🌸', color: '#f472b6' },
        { type: 'butterfly', emoji: '🦋', color: '#3b82f6' },
        { type: 'sun', emoji: '☀️', color: '#fbbf24' }
    ],
    sunset: [
        { type: 'leaf', emoji: '🍂', color: '#ea580c' },
        { type: 'flower', emoji: '🌺', color: '#ec4899' },
        { type: 'bird', emoji: '🕊️', color: '#f97316' },
        { type: 'cloud', emoji: '☁️', color: '#f472b6' }
    ],
    storm: [
        { type: 'lightning', emoji: '⚡', color: '#fbbf24' },
        { type: 'rain', emoji: '💧', color: '#06b6d4' },
        { type: 'wind', emoji: '💨', color: '#64748b' },
        { type: 'storm', emoji: '🌪️', color: '#475569' }
    ]
};
