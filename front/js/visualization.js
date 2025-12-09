// 可视化模块
class Visualization {
    constructor() {
        this.charts = {};
        this.colorPalette = [
            '#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b',
            '#fa709a', '#fee140', '#fa709a', '#fee140', '#00f2fe'
        ];
    }

    // 初始化所有图表
    initCharts() {
        this.charts.cityDistribution = echarts.init(document.getElementById('city-distribution'));
        this.charts.industryDistribution = echarts.init(document.getElementById('industry-distribution'));
        this.charts.salaryDistribution = echarts.init(document.getElementById('salary-distribution'));
        this.charts.experienceDistribution = echarts.init(document.getElementById('experience-distribution'));
        this.charts.salaryByExperience = echarts.init(document.getElementById('salary-by-experience'));
        this.charts.salaryByEducation = echarts.init(document.getElementById('salary-by-education'));
        this.charts.jobTypeTrend = echarts.init(document.getElementById('job-type-trend'));
        this.charts.companySizeDistribution = echarts.init(document.getElementById('company-size-distribution'));
        
        // 响应式调整
        window.addEventListener('resize', () => {
            Object.values(this.charts).forEach(chart => chart.resize());
        });
    }

    // 调整所有图表大小
    resizeCharts() {
        Object.values(this.charts).forEach(chart => chart.resize());
    }

    // 绘制城市分布图表
    drawCityDistribution(data) {
        const chart = this.charts.cityDistribution;
        const option = {
            tooltip: {
                trigger: 'item',
                formatter: '{b}: {c} ({d}%)'
            },
            legend: {
                orient: 'vertical',
                right: 10,
                top: 'center',
                type: 'scroll'
            },
            series: [
                {
                    name: '城市分布',
                    type: 'pie',
                    radius: ['40%', '70%'],
                    center: ['40%', '50%'],
                    avoidLabelOverlap: false,
                    itemStyle: {
                        borderRadius: 10,
                        borderColor: '#fff',
                        borderWidth: 2
                    },
                    label: {
                        show: false,
                        position: 'center'
                    },
                    emphasis: {
                        label: {
                            show: true,
                            fontSize: '18',
                            fontWeight: 'bold'
                        }
                    },
                    labelLine: {
                        show: false
                    },
                    data: data.slice(0, 25) // 增加显示城市数量到25个
                }
            ],
            color: this.colorPalette
        };
        chart.setOption(option);
    }

    // 绘制行业分布图表
    drawIndustryDistribution(data) {
        const chart = this.charts.industryDistribution;
        // 按岗位数量降序排序并显示前25个行业
        const sortedData = [...data].sort((a, b) => b.count - a.count).slice(0, 25);
        const option = {
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'shadow',
                    shadowStyle: {
                        color: 'rgba(102, 126, 234, 0.1)'
                    }
                },
                formatter: function(params) {
                    const data = params[0];
                    return `
                        <div style="padding: 10px;">
                            <strong>${data.name}</strong><br/>
                            <div style="margin-top: 5px;">
                                <span style="color: ${data.color}">●</span>
                                岗位数量: ${data.value.toLocaleString()}个<br/>
                                平均薪资: ${data.data.avg_salary.toLocaleString()}元
                            </div>
                        </div>
                    `;
                }
            },
            grid: {
                left: '12%', // 增加左侧边距以容纳更多行业名称
                right: '8%',
                bottom: '5%',
                top: '15%',
                containLabel: true
            },
            xAxis: {
                type: 'value',
                boundaryGap: [0, 0.01],
                axisLine: {
                    lineStyle: {
                        color: '#e0e0e0'
                    }
                },
                axisTick: {
                    show: false
                },
                splitLine: {
                    lineStyle: {
                        type: 'dashed',
                        color: '#f0f0f0'
                    }
                },
                axisLabel: {
                    formatter: '{value}个',
                    color: '#666'
                }
            },
            yAxis: {
                type: 'category',
                data: sortedData.map(item => item.name),
                axisLine: {
                    show: false
                },
                axisTick: {
                    show: false
                },
                axisLabel: {
                    interval: 0, // 强制显示所有标签
                    rotate: 0, // 不旋转标签，通过长名称截断处理
                    formatter: function(value) {
                        return value.length > 12 ? value.substring(0, 12) + '...' : value; // 长名称截断
                    },
                    color: '#666',
                    fontSize: 12,
                    padding: [0, 10, 0, 0]
                }
            },
            series: [
                {
                    name: '行业分布',
                    type: 'bar',
                    data: sortedData.map(item => ({
                        value: item.count,
                        name: item.name,
                        avg_salary: item.avg_salary
                    })),
                    itemStyle: {
                        color: function(params) {
                            // 使用渐变色增强视觉效果
                            return new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                                { offset: 0, color: `rgba(102, 126, 234, ${0.7 + params.dataIndex * 0.01})` },
                                { offset: 1, color: `rgba(118, 75, 162, ${0.7 + params.dataIndex * 0.01})` }
                            ]);
                        },
                        borderRadius: [0, 4, 4, 0]
                    },
                    emphasis: {
                        itemStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 1, 0, [
                                { offset: 0, color: '#5a6fd8' },
                                { offset: 1, color: '#684291' }
                            ]),
                            shadowBlur: 10,
                            shadowColor: 'rgba(102, 126, 234, 0.3)'
                        }
                    },
                    barWidth: '60%'
                }
            ],
            // 添加动画效果
            animation: true,
            animationDuration: 1500,
            animationEasing: 'cubicOut',
            animationDelay: function(idx) {
                return idx * 20;
            }
        };
        chart.setOption(option);
    }

    // 绘制薪资分布图表
    drawSalaryDistribution(data) {
        const chart = this.charts.salaryDistribution;
        const option = {
            tooltip: {
                trigger: 'axis',
                formatter: function(params) {
                    return params[0].name + '<br/>岗位数量: ' + params[0].value;
                }
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: data.map(item => item.range),
                axisLabel: {
                    interval: 0,
                    rotate: 0
                }
            },
            yAxis: {
                type: 'value',
                name: '岗位数量',
                minInterval: 1
            },
            series: [
                {
                    name: '岗位数量',
                    type: 'bar',
                    data: data.map(item => item.count),
                    itemStyle: {
                        color: '#667eea',
                        borderRadius: [4, 4, 0, 0]
                    },
                    emphasis: {
                        itemStyle: {
                            color: '#5a6fd8'
                        }
                    },
                    label: {
                        show: true,
                        position: 'top',
                        formatter: '{c}'
                    }
                }
            ]
        };
        chart.setOption(option);
    }

    // 绘制经验要求分布图表
    drawExperienceDistribution(data) {
        const chart = this.charts.experienceDistribution;
        const option = {
            tooltip: {
                trigger: 'item',
                formatter: '{b}: {c} ({d}%)'
            },
            legend: {
                orient: 'horizontal',
                bottom: 10,
                type: 'scroll'
            },
            series: [
                {
                    name: '经验要求',
                    type: 'pie',
                    radius: '60%',
                    center: ['50%', '45%'],
                    avoidLabelOverlap: false,
                    itemStyle: {
                        borderRadius: 10,
                        borderColor: '#fff',
                        borderWidth: 2
                    },
                    label: {
                        show: false
                    },
                    emphasis: {
                        label: {
                            show: true,
                            fontSize: '16',
                            fontWeight: 'bold'
                        }
                    },
                    labelLine: {
                        show: false
                    },
                    data: data
                }
            ],
            color: this.colorPalette
        };
        chart.setOption(option);
    }

    // 绘制经验与薪资关系图表
    drawSalaryByExperience(data) {
        const chart = this.charts.salaryByExperience;
        const option = {
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'cross'
                }
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: data.map(item => item.experience)
            },
            yAxis: {
                type: 'value',
                name: '平均薪资 (K/月)'
            },
            series: [
                {
                    name: '平均薪资',
                    type: 'line',
                    smooth: true,
                    data: data.map(item => item.avg_salary),
                    itemStyle: {
                        color: '#764ba2'
                    },
                    lineStyle: {
                        width: 3
                    },
                    symbol: 'circle',
                    symbolSize: 8,
                    areaStyle: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                            { offset: 0, color: 'rgba(118, 75, 162, 0.6)' },
                            { offset: 1, color: 'rgba(118, 75, 162, 0.1)' }
                        ])
                    },
                    label: {
                        show: true,
                        position: 'top',
                        formatter: '{c}K'
                    }
                }
            ]
        };
        chart.setOption(option);
    }

    // 绘制学历与薪资关系图表
    drawSalaryByEducation(data) {
        const chart = this.charts.salaryByEducation;
        const option = {
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'shadow'
                }
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: data.map(item => item.education)
            },
            yAxis: {
                type: 'value',
                name: '平均薪资 (K/月)'
            },
            series: [
                {
                    name: '平均薪资',
                    type: 'bar',
                    data: data.map(item => item.avg_salary),
                    itemStyle: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                            { offset: 0, color: '#fa709a' },
                            { offset: 1, color: '#fee140' }
                        ])
                    },
                    label: {
                        show: true,
                        position: 'top',
                        formatter: '{c}K'
                    }
                }
            ]
        };
        chart.setOption(option);
    }

    // 绘制岗位类型图表
    drawJobTypeTrend(data) {
        const chart = this.charts.jobTypeTrend;
        const option = {
            tooltip: {
                trigger: 'axis',
                axisPointer: {
                    type: 'shadow'
                }
            },
            grid: {
                left: '3%',
                right: '4%',
                bottom: '3%',
                containLabel: true
            },
            xAxis: {
                type: 'category',
                data: data.map(item => item.type)
            },
            yAxis: {
                type: 'value'
            },
            series: [
                {
                    name: '岗位数量',
                    type: 'bar',
                    data: data.map(item => item.count),
                    itemStyle: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                            { offset: 0, color: '#43e97b' },
                            { offset: 1, color: '#38f9d7' }
                        ]),
                        borderRadius: [4, 4, 0, 0]
                    },
                    emphasis: {
                        itemStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                { offset: 0, color: '#38f9d7' },
                                { offset: 1, color: '#43e97b' }
                            ])
                        }
                    },
                    label: {
                        show: true,
                        position: 'top',
                        formatter: '{c}'
                    }
                }
            ]
        };
        chart.setOption(option);
    }

    // 绘制公司规模分布图表
    drawCompanySizeDistribution(data) {
        const chart = this.charts.companySizeDistribution;
        const option = {
            tooltip: {
                trigger: 'item',
                formatter: '{b}: {c} ({d}%)'
            },
            legend: {
                orient: 'vertical',
                right: 10,
                top: 'center',
                type: 'scroll'
            },
            series: [
                {
                    name: '公司规模',
                    type: 'pie',
                    radius: ['40%', '70%'],
                    center: ['40%', '50%'],
                    avoidLabelOverlap: false,
                    itemStyle: {
                        borderRadius: 10,
                        borderColor: '#fff',
                        borderWidth: 2
                    },
                    label: {
                        show: false
                    },
                    emphasis: {
                        label: {
                            show: true,
                            fontSize: '16',
                            fontWeight: 'bold'
                        }
                    },
                    labelLine: {
                        show: false
                    },
                    data: data
                }
            ],
            color: this.colorPalette
        };
        chart.setOption(option);
    }

    // 绘制词云 - 简化版本
    drawWordCloud(containerId, words) {
        console.log('=== drawWordCloud Method Start ===');
        console.log('Container ID:', containerId);
        console.log('Words data:', words);
        console.log('Number of words:', words.length);
        
        // 直接创建一个测试div，确保能显示内容
        const testDiv = document.createElement('div');
        testDiv.id = 'test-wordcloud-output';
        testDiv.style.cssText = `
            position: fixed;
            top: 10px;
            right: 10px;
            background: white;
            padding: 10px;
            border: 1px solid red;
            z-index: 1000;
        `;
        testDiv.textContent = 'drawWordCloud called with ' + words.length + ' skills';
        
        // 移除旧的测试div
        const oldTestDiv = document.getElementById('test-wordcloud-output');
        if (oldTestDiv) {
            oldTestDiv.remove();
        }
        
        // 添加新的测试div
        document.body.appendChild(testDiv);
        
        // 查找容器
        const container = document.getElementById(containerId);
        console.log('Container element:', container);
        
        if (!container) {
            console.error(`Container with id "${containerId}" not found`);
            return;
        }
        
        // 确保容器有明确的尺寸
        container.style.width = '100%';
        container.style.height = 'auto';
        container.style.minHeight = '300px';
        container.style.backgroundColor = '#f8f9fa';
        container.style.padding = '20px';
        
        // 清空容器
        container.innerHTML = '';
        
        // 创建一个简单的技能列表
        const skillsList = document.createElement('div');
        skillsList.style.cssText = `
            display: flex;
            flex-direction: column;
            gap: 10px;
            width: 100%;
        `;
        
        // 添加标题
        const titleElement = document.createElement('h3');
        titleElement.textContent = '核心技能列表';
        titleElement.style.cssText = `
            margin: 0 0 20px 0;
            color: #333;
            font-size: 18px;
        `;
        skillsList.appendChild(titleElement);
        
        // 添加技能项
        words.forEach((skill, index) => {
            const skillItem = document.createElement('div');
            skillItem.style.cssText = `
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 10px 15px;
                background: white;
                border-radius: 8px;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                font-size: 16px;
            `;
            
            // 技能名称
            const skillName = document.createElement('span');
            skillName.textContent = skill.name;
            skillName.style.fontWeight = 'bold';
            skillName.style.color = '#333';
            
            // 技能值
            const skillValue = document.createElement('span');
            skillValue.textContent = skill.value + '%';
            skillValue.style.color = '#667eea';
            
            skillItem.appendChild(skillName);
            skillItem.appendChild(skillValue);
            skillsList.appendChild(skillItem);
        });
        
        // 添加到容器
        container.appendChild(skillsList);
        
        console.log('=== drawWordCloud Method End ===');
    }

    // 更新图表数据
    updateChart(chartName, data) {
        const chart = this.charts[chartName];
        if (chart) {
            const option = chart.getOption();
            if (option.series && option.series.length > 0) {
                option.series[0].data = data;
                chart.setOption(option);
            }
        }
    }

    // 销毁所有图表
    destroyCharts() {
        Object.values(this.charts).forEach(chart => chart.dispose());
    }
}

// 导出可视化实例
const visualization = new Visualization();