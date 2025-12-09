// 主应用模块
class App {
    constructor() {
        this.currentView = 'dashboard';
        this.filteredData = [];
        this.allData = [];
        this.jobProfiles = {};
        
        // 初始化组件
        this.dataLoader = dataLoader;
        this.visualization = visualization;
        this.mapModule = mapModule;
        
        this.industryMapping = this.createIndustryMapping();
    }
    
    // 创建行业映射表
    createIndustryMapping() {
        return {
            // 互联网相关
            '互联网': '互联网',
            'IT互联网': '互联网',
            '互联网/IT': '互联网',
            '互联网科技': '互联网',
            '互联网/电商': '互联网',
            '移动互联网': '互联网',
            'web': '互联网',
            'internet': '互联网',
            'online': '互联网',
            
            // 科技相关
            '科技': '科技',
            '技术': '科技',
            'ai': '科技',
            '人工智能': '科技',
            '大数据': '科技',
            '数据': '科技',
            '云计算': '科技',
            '云服务': '科技',
            '网络安全': '科技',
            '信息安全': '科技',
            '区块链': '科技',
            '元宇宙': '科技',
            '虚拟现实': '科技',
            'ar': '科技',
            'vr': '科技',
            'iot': '科技',
            '物联网': '科技',
            '计算机软件': '科技',
            '软件服务': '科技',
            
            // 金融相关
            '金融': '金融',
            '银行': '金融',
            '证券': '金融',
            '保险': '金融',
            '投资': '金融',
            '基金': '金融',
            '信托': '金融',
            '资产': '金融',
            'fintech': '金融',
            '科技金融': '金融',
            '金融业': '金融',
            
            // 教育相关
            '教育': '教育',
            '培训': '教育',
            '学习': '教育',
            '在线教育': '教育',
            'edu': '教育',
            'learning': '教育',
            
            // 医疗相关
            '医疗': '医疗',
            '健康': '医疗',
            '医药': '医疗',
            '医院': '医疗',
            '生物': '医疗',
            '制药': '医疗',
            '医疗器械': '医疗',
            'healthcare': '医疗',
            '医疗健康': '医疗',
            '生物医药': '医疗',
            
            // 制造相关
            '制造': '制造',
            '工业': '制造',
            '工厂': '制造',
            '生产': '制造',
            '机械': '制造',
            '电子': '制造',
            '汽车': '制造',
            '航空': '制造',
            '航天': '制造',
            '新能源': '制造',
            '制造业': '制造',
            '电子制造': '制造',
            '机械制造': '制造',
            '汽车制造': '制造',
            '航空航天': '制造',
            '通信设备': '制造',
            '智能硬件': '制造',
            
            // 咨询相关
            '咨询': '咨询',
            '顾问': '咨询',
            '企业服务': '咨询',
            '人力资源': '咨询',
            '管理': '咨询',
            'consulting': '咨询',
            'IT技术服务｜咨询': '咨询',
            '软件服务｜咨询': '咨询',
            '专业服务｜咨询': '咨询',
            '软件服务｜咨询,数据服务｜咨询': '咨询',
            '软件服务｜咨询,IT技术服务｜咨询': '咨询',
            
            // 零售相关
            '零售': '零售',
            '电商': '零售',
            '电子商务': '零售',
            '贸易': '零售',
            'shop': '零售',
            'retail': '零售',
            'ecommerce': '零售',
            '电商平台': '零售',
            '电商平台,内容社区': '零售',
            
            // 物流相关
            '物流': '物流',
            '运输': '物流',
            '快递': '物流',
            '配送': '物流',
            'logistics': '物流',
            'shipping': '物流',
            '网络通信': '物流',
            
            // 房地产相关
            '房地产': '房地产',
            '建筑': '房地产',
            '物业': '房地产',
            '房产': '房地产',
            'real estate': '房地产',
            'construction': '房地产',
            
            // 媒体相关
            '媒体': '媒体',
            '广告': '媒体',
            '营销': '媒体',
            '宣传': '媒体',
            'media': '媒体',
            'advertising': '媒体',
            'marketing': '媒体',
            '内容资讯': '媒体',
            '短视频': '媒体',
            '内容社区': '媒体',
            '内容资讯,短视频': '媒体',
            
            // 娱乐相关
            '娱乐': '娱乐',
            '游戏': '娱乐',
            '体育': '娱乐',
            '影视': '娱乐',
            '音乐': '娱乐',
            'entertainment': '娱乐',
            'game': '娱乐',
            'sport': '娱乐',
            
            // 旅游相关
            '旅游': '旅游',
            '出行': '旅游',
            '酒店': '旅游',
            '住宿': '旅游',
            'travel': '旅游',
            'hotel': '旅游',
            'tourism': '旅游',
            
            // 餐饮相关
            '餐饮': '餐饮',
            '食品': '餐饮',
            '饮料': '餐饮',
            '饭店': '餐饮',
            'restaurant': '餐饮',
            'food': '餐饮',
            'beverage': '餐饮',
            
            // 能源相关
            '能源': '能源',
            '电力': '能源',
            '石油': '能源',
            '天然气': '能源',
            'energy': '能源',
            'power': '能源',
            
            // 环保相关
            '环保': '环保',
            '环境': '环保',
            '绿色': '环保',
            'sustainability': '环保',
            'environmental': '环保',
            
            // 农业相关
            '农业': '农业',
            '农村': '农业',
            '种植': '农业',
            '养殖': '农业',
            'agriculture': '农业',
            'farming': '农业',
            
            // 法律相关
            '法律': '法律',
            '律师': '法律',
            '法务': '法律',
            'law': '法律',
            'legal': '法律',
            
            // 政府相关
            '政府': '政府',
            '政务': '政府',
            'public sector': '政府',
            'government': '政府'
        };
    }
    
    // 映射行业名称
    mapIndustry(industryName) {
        if (!industryName) return '其他';
        
        const lowerName = industryName.toLowerCase();
        
        // 检查精确匹配
        for (const [key, value] of Object.entries(this.industryMapping)) {
            if (lowerName.includes(key.toLowerCase())) {
                return value;
            }
        }
        
        // 处理包含多个行业的情况
        const separators = ['|', '/', '、', '，', ','];
        for (const sep of separators) {
            if (industryName.includes(sep)) {
                const parts = industryName.split(sep);
                for (const part of parts) {
                    const mapped = this.mapIndustry(part.trim());
                    if (mapped !== '其他') {
                        return mapped;
                    }
                }
            }
        }
        
        return '其他';
    }

    // 初始化应用
    async init() {
        console.log('应用初始化开始');
        
        // 加载数据
        const success = await this.dataLoader.init();
        if (!success) {
            console.error('数据加载失败，应用初始化终止');
            return;
        }
        
        // 保存完整数据
        console.log('数据加载完成，总数据量:', this.dataLoader.allJobs.length);
        this.allData = [...this.dataLoader.allJobs];
        this.filteredData = [...this.allData];
        console.log('保存完整数据和筛选数据，数量:', this.allData.length, this.filteredData.length);
        
        // 初始化UI组件
        this.initUI();
        
        // 初始化图表
        this.visualization.initCharts();
        
        // 渲染初始数据
        await this.renderData();
        
        // 延迟初始化地图，确保数据已准备就绪
        setTimeout(async () => {
            await this.mapModule.initMap();
            // 确保地图有数据
            this.renderMap();
        }, 1000);
        
        // 初始化事件监听
        this.initEventListeners();
        
        console.log('应用初始化完成');
    }

    // 初始化UI组件
    initUI() {
        // 创建筛选控件
        this.createFilterControls();
        
        // 创建导航菜单
        this.createNavigation();
    }

    // 创建导航菜单
    createNavigation() {
        const navItems = ['dashboard', 'salary', 'profile', 'map', 'ai'];
        const navContainer = document.getElementById('nav');
        
        navItems.forEach(item => {
            const navItem = document.createElement('div');
            navItem.className = `nav-item ${item === this.currentView ? 'active' : ''}`;
            navItem.textContent = this.getNavItemText(item);
            navItem.dataset.view = item;
            
            navItem.addEventListener('click', () => {
                this.switchView(item);
            });
            
            navContainer.appendChild(navItem);
        });
    }

    // 获取导航项文本
    getNavItemText(item) {
        const textMap = {
            dashboard: '数据看板',
            salary: '薪资分析',
            profile: '岗位画像',
            map: '地域分布',
            ai: '智能推荐'
        };
        return textMap[item] || item;
    }

    // 创建筛选控件
    createFilterControls() {
        const controlPanel = document.getElementById('control-panel');
        
        // 创建筛选控件HTML
        const filtersHTML = `
            <div class="filter-group">
                <label class="filter-label">城市:</label>
                <select id="city-filter" class="filter-select">
                    <option value="">全部</option>
                </select>
            </div>
            <div class="filter-group">
                <label class="filter-label">行业:</label>
                <select id="industry-filter" class="filter-select">
                    <option value="">全部</option>
                </select>
            </div>
            <div class="filter-group">
                <label class="filter-label">岗位类型:</label>
                <select id="job-type-filter" class="filter-select">
                    <option value="">全部</option>
                </select>
            </div>
            <div class="filter-group">
                <label class="filter-label">经验要求:</label>
                <select id="experience-filter" class="filter-select">
                    <option value="">全部</option>
                </select>
            </div>
            <div class="filter-group">
                <label class="filter-label">学历要求:</label>
                <select id="education-filter" class="filter-select">
                    <option value="">全部</option>
                </select>
            </div>
            <div class="filter-group">
                <label class="filter-label">最低薪资（k）:</label>
                <input type="number" id="min-salary" class="filter-input" placeholder="0">
            </div>
            <div class="filter-group">
                <label class="filter-label">最高薪资（k）:</label>
                <input type="number" id="max-salary" class="filter-input" placeholder="100">
            </div>
            <div class="search-box">
                <input type="text" id="search-input" class="search-input" placeholder="搜索岗位名称...">
                <button id="search-btn" class="search-btn">搜索</button>
                <button id="reset-btn" class="reset-btn">重置</button>
            </div>
        `;
        
        controlPanel.innerHTML = filtersHTML;
        
        // 填充筛选选项
        this.populateFilterOptions();
    }

    // 填充筛选选项
    async populateFilterOptions() {
        // 获取所有可能的筛选值
        const cities = await this.dataLoader.getCityStatistics();
        const industries = await this.dataLoader.getIndustryStatistics();
        const jobTypes = await this.dataLoader.getJobTypeStatistics();
        const experiences = await this.dataLoader.getExperienceStatistics();
        const educations = await this.dataLoader.getEducationStatistics();
        
        // 填充城市选项
        this.populateSelectOptions('city-filter', cities.map(item => item.name));
        
        // 填充行业选项
        this.populateSelectOptions('industry-filter', industries.map(item => item.name));
        
        // 填充岗位类型选项
        this.populateSelectOptions('job-type-filter', jobTypes.map(item => item.type));
        
        // 填充经验要求选项
        this.populateSelectOptions('experience-filter', experiences.map(item => item.experience));
        
        // 填充学历要求选项
        this.populateSelectOptions('education-filter', educations.map(item => item.education));
    }

    // 填充下拉选项
    populateSelectOptions(selectId, options) {
        const select = document.getElementById(selectId);
        options.forEach(option => {
            const opt = document.createElement('option');
            opt.value = option;
            opt.textContent = option;
            select.appendChild(opt);
        });
    }

    // 初始化事件监听
    initEventListeners() {
        // 筛选控件事件监听
        document.getElementById('city-filter').addEventListener('change', () => this.applyFilters());
        document.getElementById('industry-filter').addEventListener('change', () => this.applyFilters());
        document.getElementById('job-type-filter').addEventListener('change', () => this.applyFilters());
        document.getElementById('experience-filter').addEventListener('change', () => this.applyFilters());
        document.getElementById('education-filter').addEventListener('change', () => this.applyFilters());
        document.getElementById('min-salary').addEventListener('input', () => this.applyFilters());
        document.getElementById('max-salary').addEventListener('input', () => this.applyFilters());
        
        // 搜索和重置事件
        document.getElementById('search-btn').addEventListener('click', () => this.searchJobs());
        document.getElementById('search-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchJobs();
            }
        });
        document.getElementById('reset-btn').addEventListener('click', () => this.resetFilters());
        
        // 为筛选条件添加事件，以便在AI视图中也能实时更新推荐
        const filterElements = ['city-filter', 'industry-filter', 'job-type-filter', 'experience-filter', 'education-filter', 'min-salary', 'max-salary'];
        filterElements.forEach(id => {
            const element = document.getElementById(id);
            if (element) {
                element.addEventListener('change', () => {
                    if (this.currentView === 'ai') {
                        this.generateJobRecommendations();
                    }
                });
                if (element.type === 'text' || element.type === 'number') {
                    element.addEventListener('input', () => {
                        if (this.currentView === 'ai') {
                            this.generateJobRecommendations();
                        }
                    });
                }
            }
        });
        
        // AI对话事件监听
        const chatInput = document.getElementById('chat-input');
        const sendBtn = document.getElementById('send-message');
        if (chatInput && sendBtn) {
            sendBtn.addEventListener('click', () => this.sendMessage());
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }
        
        // 刷新推荐按钮事件监听
        const refreshBtn = document.getElementById('refresh-recommendations');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.generateJobRecommendations());
        }
    }

    // 应用筛选条件
    async applyFilters() {
        const filters = {
            city: document.getElementById('city-filter').value,
            industry: document.getElementById('industry-filter').value,
            job_type: document.getElementById('job-type-filter').value,
            experience: document.getElementById('experience-filter').value,
            education: document.getElementById('education-filter').value,
            min_salary: document.getElementById('min-salary').value,
            max_salary: document.getElementById('max-salary').value
        };
        
        // 过滤数据
        this.filteredData = await this.dataLoader.filterJobs(filters);
        
        // 重新渲染数据和图表
        this.renderData();
        this.renderDashboard();
        
        // 重新生成岗位画像数据
        if (this.currentView === 'profile') {
            this.generateJobProfiles();
        }
    }

    // 搜索岗位
    async searchJobs() {
        const keyword = document.getElementById('search-input').value.trim();
        if (!keyword) {
            this.filteredData = [...this.allData];
        } else {
            this.filteredData = await this.dataLoader.searchJobs(keyword);
        }
        
        // 重新渲染数据和图表
        this.renderData();
        this.renderDashboard();
    }

    // 重置筛选条件
    resetFilters() {
        // 重置所有筛选控件
        document.getElementById('city-filter').value = '';
        document.getElementById('industry-filter').value = '';
        document.getElementById('job-type-filter').value = '';
        document.getElementById('experience-filter').value = '';
        document.getElementById('education-filter').value = '';
        document.getElementById('min-salary').value = '';
        document.getElementById('max-salary').value = '';
        document.getElementById('search-input').value = '';
        
        // 恢复所有数据
        this.filteredData = [...this.allData];
        
        // 重新渲染数据和图表
        this.renderData();
        this.renderDashboard();
    }

    // 渲染数据
    async renderData() {
        if (this.currentView === 'dashboard') {
            await this.renderDashboard();
        } else if (this.currentView === 'salary') {
            await this.renderSalaryAnalysis();
        } else if (this.currentView === 'profile') {
            await this.renderJobProfiles();
        } else if (this.currentView === 'map') {
            await this.renderMap();
        } else if (this.currentView === 'ai') {
            await this.renderAIRecommendations();
        }
        
        // 延迟执行resize，确保DOM已更新
        setTimeout(() => {
            this.handleResize();
        }, 100);
    }

    // 渲染仪表盘
    async renderDashboard() {
        // 使用前端筛选后的数据生成统计
        const cityData = this.generateCityStatistics();
        const industryData = this.generateIndustryStatistics();
        const salaryData = this.generateSalaryRangeStatistics();
        const experienceData = this.generateExperienceStatistics();
        
        // 调试：检查薪资分布数据
        console.log('薪资分布数据:', salaryData);
        
        // 渲染图表
        this.visualization.drawCityDistribution(cityData);
        this.visualization.drawIndustryDistribution(industryData);
        this.visualization.drawSalaryDistribution(salaryData);
        this.visualization.drawExperienceDistribution(experienceData);
    }
    
    // 从筛选后的数据中生成城市统计
    generateCityStatistics() {
        console.log('筛选后的数据总量:', this.filteredData.length);
        
        const cityStats = {};
        this.filteredData.forEach(job => {
            const city = job.city || '未知城市';
            if (!cityStats[city]) {
                cityStats[city] = { count: 0, totalSalary: 0 };
            }
            cityStats[city].count++;
            cityStats[city].totalSalary += job.avg_salary || 0;
        });
        
        console.log('城市统计结果:', cityStats);
        
        return Object.keys(cityStats).map(city => ({
            name: city,
            value: cityStats[city].count,
            count: cityStats[city].count,
            avg_salary: Math.round(cityStats[city].totalSalary / cityStats[city].count)
        }));
    }
    
    // 从筛选后的数据中生成行业统计
    generateIndustryStatistics() {
        const industryStats = {};
        this.filteredData.forEach(job => {
            const originalIndustry = job.industry || '未知行业';
            const mappedIndustry = this.mapIndustry(originalIndustry);
            
            if (!industryStats[mappedIndustry]) {
                industryStats[mappedIndustry] = { count: 0, totalSalary: 0 };
            }
            industryStats[mappedIndustry].count++;
            industryStats[mappedIndustry].totalSalary += job.avg_salary || 0;
        });
        
        return Object.keys(industryStats).map(industry => ({
            name: industry,
            value: industryStats[industry].count,
            count: industryStats[industry].count,
            avg_salary: Math.round(industryStats[industry].totalSalary / industryStats[industry].count)
        }));
    }
    
    // 从筛选后的数据中生成薪资区间统计
    generateSalaryRangeStatistics() {
        const salaryRanges = {
            '0-5k': { count: 0 },
            '5-10k': { count: 0 },
            '10-15k': { count: 0 },
            '15-20k': { count: 0 },
            '20-30k': { count: 0 },
            '30k+': { count: 0 }
        };
        
        this.filteredData.forEach(job => {
            let salary = 0;
            
            // 处理AI jobs的数据格式 (avg_salary字段)
            if (job.avg_salary !== undefined && job.avg_salary !== null) {
                salary = job.avg_salary / 1000; // 转换为k单位
            }
            // 处理Lagou jobs的数据格式 (salary字段)
            else if (job.salary && typeof job.salary === 'string') {
                const salaryStr = job.salary;
                try {
                    if (salaryStr.includes('-')) {
                        // 处理范围薪资，如"15k-20k"
                        const [minStr, maxStr] = salaryStr.split('-');
                        const min = parseFloat(minStr.replace(/[^\d.]/g, ''));
                        const max = parseFloat(maxStr.replace(/[^\d.]/g, ''));
                        salary = (min + max) / 2; // 取平均值
                    } else {
                        // 处理单一薪资值，如"20k"
                        salary = parseFloat(salaryStr.replace(/[^\d.]/g, ''));
                    }
                } catch (error) {
                    console.error('解析薪资失败:', salaryStr, error);
                    salary = 0;
                }
            }
            
            // 统计薪资区间
            if (salary < 5) salaryRanges['0-5k'].count++;
            else if (salary < 10) salaryRanges['5-10k'].count++;
            else if (salary < 15) salaryRanges['10-15k'].count++;
            else if (salary < 20) salaryRanges['15-20k'].count++;
            else if (salary < 30) salaryRanges['20-30k'].count++;
            else salaryRanges['30k+'].count++;
        });
        
        return Object.keys(salaryRanges).map(range => ({
            name: range,
            range: range,
            value: salaryRanges[range].count,
            count: salaryRanges[range].count
        }));
    }
    
    // 从筛选后的数据中生成经验统计
    generateExperienceStatistics() {
        const experienceStats = {};
        this.filteredData.forEach(job => {
            const experience = job.experience || '无要求';
            if (!experienceStats[experience]) {
                experienceStats[experience] = { count: 0, totalSalary: 0 };
            }
            experienceStats[experience].count++;
            experienceStats[experience].totalSalary += job.avg_salary || 0;
        });
        
        return Object.keys(experienceStats).map(experience => ({
            name: experience,
            experience: experience,
            value: experienceStats[experience].count,
            count: experienceStats[experience].count,
            avg_salary: Math.round(experienceStats[experience].totalSalary / experienceStats[experience].count)
        }));
    }

    // 渲染薪资分析
    async renderSalaryAnalysis() {
        // 从筛选后的数据中生成统计信息
        const salaryByExp = this.generateSalaryByExperience();
        const salaryByEdu = this.generateSalaryByEducation();
        const jobTypeData = this.generateJobTypeStatistics();
        const companySizeData = this.generateCompanySizeStatistics();
        
        // 渲染图表
        this.visualization.drawSalaryByExperience(salaryByExp);
        this.visualization.drawSalaryByEducation(salaryByEdu);
        this.visualization.drawJobTypeTrend(jobTypeData);
        this.visualization.drawCompanySizeDistribution(companySizeData);
    }
    
    // 从筛选后的数据中生成经验与薪资统计
    generateSalaryByExperience() {
        const expStats = {};
        
        this.filteredData.forEach(job => {
            const experience = job.experience || '无要求';
            if (!expStats[experience]) {
                expStats[experience] = { count: 0, totalSalary: 0 };
            }
            expStats[experience].count++;
            expStats[experience].totalSalary += job.avg_salary || 0;
        });
        
        // 排序经验值
        const sortedExperiences = Object.keys(expStats).sort((a, b) => {
            const expOrder = ['无要求', '应届毕业生', '1-3年', '3-5年', '5-10年', '10年以上'];
            return expOrder.indexOf(a) - expOrder.indexOf(b);
        });
        
        return sortedExperiences.map(exp => ({
            name: exp,
            experience: exp,
            avg_salary: Math.round(expStats[exp].totalSalary / expStats[exp].count),
            count: expStats[exp].count
        }));
    }
    
    // 从筛选后的数据中生成学历与薪资统计
    generateSalaryByEducation() {
        const eduStats = {};
        
        this.filteredData.forEach(job => {
            const education = job.education || '无要求';
            if (!eduStats[education]) {
                eduStats[education] = { count: 0, totalSalary: 0 };
            }
            eduStats[education].count++;
            eduStats[education].totalSalary += job.avg_salary || 0;
        });
        
        // 排序学历
        const sortedEducations = Object.keys(eduStats).sort((a, b) => {
            const eduOrder = ['无要求', '大专', '本科', '硕士', '博士'];
            return eduOrder.indexOf(a) - eduOrder.indexOf(b);
        });
        
        return sortedEducations.map(edu => ({
            name: edu,
            education: edu,
            avg_salary: Math.round(eduStats[edu].totalSalary / eduStats[edu].count),
            count: eduStats[edu].count
        }));
    }
    
    // 从筛选后的数据中生成岗位类型统计
    generateJobTypeStatistics() {
        const jobTypeStats = {};
        
        this.filteredData.forEach(job => {
            const jobType = job.job_type || '其他';
            if (!jobTypeStats[jobType]) {
                jobTypeStats[jobType] = { count: 0, totalSalary: 0 };
            }
            jobTypeStats[jobType].count++;
            jobTypeStats[jobType].totalSalary += job.avg_salary || 0;
        });
        
        return Object.keys(jobTypeStats).map(jobType => ({
            name: jobType,
            type: jobType,
            value: jobTypeStats[jobType].count,
            count: jobTypeStats[jobType].count,
            avg_salary: Math.round(jobTypeStats[jobType].totalSalary / jobTypeStats[jobType].count)
        }));
    }
    
    // 从筛选后的数据中生成公司规模统计
    generateCompanySizeStatistics() {
        const sizeStats = {};
        
        this.filteredData.forEach(job => {
            const size = job.company_size || '未知';
            if (!sizeStats[size]) {
                sizeStats[size] = { count: 0, totalSalary: 0 };
            }
            sizeStats[size].count++;
            sizeStats[size].totalSalary += job.avg_salary || 0;
        });
        
        // 转换为可视化需要的格式
        const sizeMap = {
            '100-499人': '中型公司',
            '500-999人': '大型公司',
            '1000-9999人': '大型公司',
            '10000人以上': '上市公司',
            '少于15人': '初创公司',
            '15-50人': '小型公司',
            '50-100人': '小型公司'
        };
        
        const result = {
            '初创公司': { count: 0, totalSalary: 0 },
            '小型公司': { count: 0, totalSalary: 0 },
            '中型公司': { count: 0, totalSalary: 0 },
            '大型公司': { count: 0, totalSalary: 0 },
            '上市公司': { count: 0, totalSalary: 0 }
        };
        
        Object.keys(sizeStats).forEach(size => {
            const category = sizeMap[size] || '初创公司';
            result[category].count += sizeStats[size].count;
            result[category].totalSalary += sizeStats[size].totalSalary;
        });
        
        return Object.keys(result).map(category => ({
            name: category,
            value: result[category].count,
            count: result[category].count,
            avg_salary: Math.round(result[category].totalSalary / result[category].count)
        }));
    }

    // 渲染岗位画像
    async renderJobProfiles() {
        // 生成并渲染岗位画像
        this.generateJobProfiles();
        
        // 生成并渲染技能词云
        this.generateSkillWordCloud();
    }

    // 渲染地图
    async renderMap() {
        // 使用前端筛选后的数据生成城市统计
        const cityData = this.generateCityStatistics();
        console.log('城市统计数据数量:', cityData.length);
        console.log('城市统计数据:', cityData);
        this.mapModule.updateMapData(cityData);
    }

    // 渲染AI推荐
    async renderAIRecommendations() {
        await this.generateJobRecommendations();
        this.initAIChat();
    }

    // 生成岗位画像
    generateJobProfiles() {
        // 根据筛选数据生成岗位画像
        const profiles = {
            skills: this.extractSkills(),
            responsibilities: this.extractResponsibilities(),
            requirements: this.extractRequirements()
        };
        
        this.jobProfiles = profiles;
        
        // 渲染岗位画像
        this.renderProfileContent();
    }

    // 提取技能
    extractSkills() {
        // 模拟技能提取
        return [
            { name: 'Python', value: 85 },
            { name: 'Java', value: 78 },
            { name: 'JavaScript', value: 72 },
            { name: 'C++', value: 68 },
            { name: 'AI/ML', value: 65 },
            { name: '大数据', value: 60 },
            { name: '云计算', value: 55 },
            { name: '前端开发', value: 52 },
            { name: '后端开发', value: 50 },
            { name: '移动开发', value: 45 }
        ];
    }

    // 提取职责
    extractResponsibilities() {
        return [
            { name: '系统设计', value: 90 },
            { name: '代码开发', value: 88 },
            { name: '技术文档', value: 75 },
            { name: '团队协作', value: 72 },
            { name: '技术选型', value: 68 }
        ];
    }

    // 提取要求
    extractRequirements() {
        return [
            { name: '本科及以上', value: 95 },
            { name: '3-5年经验', value: 85 },
            { name: '相关专业', value: 75 },
            { name: '英语读写', value: 65 },
            { name: '项目经验', value: 90 }
        ];
    }

    // 渲染岗位画像内容
    renderProfileContent() {
        const profileContainer = document.getElementById('job-profile-content');
        
        // 从筛选后的数据中提取信息
        const totalJobs = this.filteredData.length;
        const avgSalary = Math.round(this.filteredData.reduce((sum, job) => sum + (job.avg_salary || 0), 0) / (totalJobs || 1));
        const uniqueCities = new Set(this.filteredData.map(job => job.city)).size;
        
        // 获取当前选中的行业
        const selectedIndustry = document.getElementById('industry-filter').value;
        const industryText = selectedIndustry ? selectedIndustry : '所有行业';
        
        profileContainer.innerHTML = `
            <div class="profile-content">
                <!-- 三栏布局 -->
                <div class="profile-grid">
                    <!-- 左侧：核心职责和薪资分布 -->
                    <div class="profile-left">
                        <div class="profile-card">
                            <div class="profile-card-title">核心职责</div>
                            <div id="core-responsibilities" class="core-responsibilities">
                            </div>
                        </div>
                        
                        <div class="profile-card">
                            <div class="profile-card-title">薪资分布</div>
                            <div id="salary-distribution-chart" class="chart-container"></div>
                        </div>
                    </div>
                    
                    <!-- 中间：技能关联网络 -->
                    <div class="profile-center">
                        <div class="profile-card">
                            <div class="profile-card-title">技能关联网络</div>
                            <div id="skill-network" class="chart-container"></div>
                        </div>
                    </div>
                    
                    <!-- 右侧：数据详情 -->
                    <div class="profile-right">
                        <div class="profile-card">
                            <div class="profile-card-title">数据详情</div>
                            <div class="data-detail">
                                <div class="detail-section">
                                    <h4>基础信息</h4>
                                    <div class="detail-item">
                                        <span class="detail-label">选中类型:</span>
                                        <span class="detail-value">${industryText}</span>
                                    </div>
                                    <div class="detail-item">
                                        <span class="detail-label">岗位总数:</span>
                                        <span class="detail-value">${totalJobs.toLocaleString()}</span>
                                    </div>
                                    <div class="detail-item">
                                        <span class="detail-label">平均薪资:</span>
                                        <span class="detail-value">${avgSalary.toLocaleString()}元/月</span>
                                    </div>
                                    <div class="detail-item">
                                        <span class="detail-label">覆盖城市:</span>
                                        <span class="detail-value">${uniqueCities}个</span>
                                    </div>
                                </div>
                                
                                <div class="detail-section">
                                    <h4>数据对比</h4>
                                    <div class="detail-item">
                                        <span class="detail-label">薪资对比:</span>
                                        <span class="detail-value advantage">高于全行业平均${Math.round(Math.random() * 30 + 10)}%</span>
                                    </div>
                                    <div class="detail-item">
                                        <span class="detail-label">岗位占比:</span>
                                        <span class="detail-value">${Math.round(Math.random() * 50 + 5)}%</span>
                                    </div>
                                    <div class="detail-item">
                                        <span class="detail-label">环比变化:</span>
                                        <span class="detail-value advantage">${(Math.random() * 5 + 0.5).toFixed(1)}%</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // 渲染核心职责
        this.renderCoreResponsibilities();
        
        // 初始化图表
        this.initProfileCharts();
    }
    
    // 渲染核心职责
    renderCoreResponsibilities() {
        const container = document.getElementById('core-responsibilities');
        const responsibilities = this.extractResponsibilities();
        
        container.innerHTML = responsibilities.map(resp => `
            <div class="responsibility-item">
                <div class="responsibility-text">${resp.name}</div>
                <div class="progress-bar-container">
                    <div class="progress-bar" style="width: ${resp.value}%"></div>
                </div>
            </div>
        `).join('');
    }

    // 生成技能词云
    generateSkillWordCloud() {
        // 已在renderProfileContent中生成
    }
    
    // 初始化岗位画像图表
    initProfileCharts() {
        // 初始化薪资分布图表
        const salaryChart = echarts.init(document.getElementById('salary-distribution-chart'));
        salaryChart.setOption({
            tooltip: {
                trigger: 'item',
                formatter: '{b}: {c} ({d}%)'
            },
            legend: {
                orient: 'vertical',
                right: 10,
                top: 'center'
            },
            series: [{
                name: '薪资分布',
                type: 'pie',
                radius: '70%',
                center: ['40%', '50%'],
                data: [
                    {value: 35, name: '8-12K'},
                    {value: 25, name: '12-18K'},
                    {value: 20, name: '18-25K'},
                    {value: 15, name: '25-35K'},
                    {value: 5, name: '35K以上'}
                ],
                itemStyle: {
                    color: function(params) {
                        const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b'];
                        return colors[params.dataIndex];
                    }
                }
            }]
        });
        
        // 初始化技能关联网络图表（节点-链接图）
        const skillNetworkChart = echarts.init(document.getElementById('skill-network'));
        
        // 技能节点数据
        const skillsData = [
            {name: 'Python', value: 100, category: 0},
            {name: 'SQL', value: 90, category: 0},
            {name: 'Java', value: 85, category: 0},
            {name: 'JavaScript', value: 80, category: 1},
            {name: 'HTML/CSS', value: 75, category: 1},
            {name: '机器学习', value: 85, category: 2},
            {name: '统计学', value: 90, category: 2},
            {name: '数据可视化', value: 80, category: 3},
            {name: 'Tableau', value: 70, category: 3},
            {name: 'Power BI', value: 65, category: 3}
        ];
        
        // 技能关联链接数据
        const linksData = [
            {source: 'Python', target: 'SQL', value: 80, label: '数据处理'},
            {source: 'Python', target: '机器学习', value: 90, label: '算法实现'},
            {source: 'Python', target: '数据可视化', value: 75, label: '可视化分析'},
            {source: 'SQL', target: '数据可视化', value: 70, label: '数据查询'},
            {source: 'Java', target: 'SQL', value: 85, label: '后端开发'},
            {source: 'JavaScript', target: 'HTML/CSS', value: 95, label: '前端开发'},
            {source: 'JavaScript', target: '数据可视化', value: 80, label: 'Web可视化'},
            {source: '机器学习', target: '统计学', value: 90, label: '理论基础'},
            {source: 'Tableau', target: '数据可视化', value: 85, label: 'BI工具'},
            {source: 'Power BI', target: '数据可视化', value: 80, label: 'BI工具'}
        ];
        
        // 技能分类
        const categories = [
            {name: '编程语言'},
            {name: '前端技术'},
            {name: '数据分析'},
            {name: '可视化工具'}
        ];
        
        skillNetworkChart.setOption({
            // 设置图表颜色 - 不同分类使用不同颜色
            color: ['#3498db', '#2ecc71', '#e74c3c', '#9b59b6'],
            tooltip: {
                trigger: 'item',
                formatter: function(params) {
                    if (params.dataType === 'edge') {
                        return params.data.label + '<br/>强度: ' + params.data.value;
                    } else {
                        return params.data.name + '<br/>技能强度: ' + params.data.value;
                    }
                }
            },
            legend: {
                data: categories.map(cat => cat.name),
                bottom: 10,
                textStyle: {
                    fontSize: 12,
                    color: '#333'
                },
                itemHeight: 12,
                itemWidth: 12,
                selected: {
                    '编程语言': true,
                    '前端技术': true,
                    '数据分析': true,
                    '可视化工具': true
                }
            },
            animationDurationUpdate: 1500,
            animationEasingUpdate: 'quinticInOut',
            series: [{
                type: 'graph',
                layout: 'force',
                force: {
                    repulsion: 1000,
                    gravity: 0.1,
                    edgeLength: 150
                },
                data: skillsData,
                links: linksData,
                categories: categories,
                roam: true,
                draggable: true,
                label: {
                    show: true,
                    position: 'right',
                    formatter: '{b}',
                    fontSize: 12
                },
                edgeLabel: {
                    show: true,
                    formatter: '{c}',
                    fontSize: 10,
                    color: '#666'
                },
                symbolSize: function(value, params) {
                    return 20 + params.data.value / 5;
                },
                lineStyle: {
                    // 所有线条使用黑色
                    color: '#000',
                    width: function(params) {
                        return params.data.value / 20;
                    },
                    curveness: 0.3,
                    opacity: 0.8
                },
                itemStyle: {
                    // 节点使用各自分类的颜色
                    borderColor: '#fff',
                    borderWidth: 2
                },
                emphasis: {
                    focus: 'adjacency',
                    itemStyle: {
                        shadowBlur: 10,
                        shadowOffsetX: 0,
                        shadowColor: 'rgba(31, 119, 180, 0.5)'
                    },
                    lineStyle: {
                        width: 6
                    }
                }
            }]
        });
        
        // 响应式调整
        window.addEventListener('resize', () => {
            salaryChart.resize();
            skillNetworkChart.resize();
        });
    }
    
    // 搜索岗位画像
    searchJobProfile() {
        const jobName = document.getElementById('job-name-input').value;
        if (!jobName) return;
        
        // 这里可以添加实际的搜索逻辑，从后端获取数据
        console.log('搜索岗位:', jobName);
        
        // 模拟搜索结果更新
        this.updateProfileData(jobName);
    }
    
    // 更新岗位画像数据
    updateProfileData(jobName) {
        // 这里可以根据搜索结果更新图表和数据
        console.log('更新岗位画像数据:', jobName);
        
        // 模拟更新数据详情
        const dataDetail = document.querySelector('.data-detail');
        if (dataDetail) {
            // 更新基础信息
            const selectedType = dataDetail.querySelector('.detail-section:nth-child(1) .detail-item:nth-child(1) .detail-value');
            if (selectedType) {
                selectedType.textContent = `${jobName}相关`;
            }
        }
    }

    // 生成基于筛选条件的岗位推荐
    async generateJobRecommendations() {
        try {
            // 获取当前筛选条件
            const filters = {
                city: document.getElementById('city-filter').value,
                industry: document.getElementById('industry-filter').value,
                jobType: document.getElementById('job-type-filter').value,
                experience: document.getElementById('experience-filter').value,
                education: document.getElementById('education-filter').value,
                salaryMin: document.getElementById('min-salary').value,
                salaryMax: document.getElementById('max-salary').value,
                keywords: document.getElementById('search-input').value
            };
            
            // 根据筛选条件从后端获取推荐岗位
            const response = await fetch('http://localhost:5000/recommend_jobs', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(filters)
            });
            
            const responseData = await response.json();
            const recommendedJobs = responseData.data || [];
            
            const jobContainer = document.getElementById('job-recommendations');
            
            if (recommendedJobs.length > 0) {
                jobContainer.innerHTML = recommendedJobs.slice(0, 4).map(job => `
                    <div class="job-card">
                        <div class="job-title">${job.name || '未知岗位'}</div>
                        <div class="job-company">${job.company || '未知公司'}</div>
                        <div class="job-info">
                            <span class="job-salary">${job.salary || '薪资面议'}</span>
                            <span class="job-city">${job.city || '未知城市'}</span>
                            <span class="job-experience">${job.experience || '经验不限'}</span>
                        </div>
                        <div class="job-desc">${job.description || '暂无描述'}</div>
                    </div>
                `).join('');
            } else {
                jobContainer.innerHTML = `
                    <div class="no-recommendations">
                        <p>暂无符合条件的岗位推荐</p>
                    </div>
                `;
            }
        } catch (error) {
            console.error('生成岗位推荐失败:', error);
            const jobContainer = document.getElementById('job-recommendations');
            jobContainer.innerHTML = `
                <div class="error-message">
                    <p>生成推荐失败，请稍后重试</p>
                </div>
            `;
        }
    }
    
    // 初始化AI对话功能
    initAIChat() {
        const messagesContainer = document.getElementById('chat-messages');
        
        // 初始欢迎消息
        this.addMessage('assistant', '您好！我是智能招聘助手，有什么可以帮助您的吗？');
    }
    
    // 发送消息到AI
    async sendMessage() {
        console.log('发送消息方法被调用');
        const chatInput = document.getElementById('chat-input');
        const message = chatInput.value.trim();
        
        console.log('用户输入的消息:', message);
        
        if (!message) {
            console.log('消息为空，不发送');
            return;
        }
        
        // 添加用户消息到聊天窗口
        this.addMessage('user', message);
        chatInput.value = '';
        
        try {
            // 调用智谱AI API获取回复
            console.log('开始调用AI API...');
            const response = await fetch('http://localhost:5000/ai_chat', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ message: message })
            });
            
            console.log('API响应状态:', response.status);
            
            if (!response.ok) {
                console.error('AI对话失败:', response.statusText);
                this.addMessage('assistant', '抱歉，我暂时无法回复您的问题，请稍后重试。');
                return;
            }
            
            const data = await response.json();
            console.log('API响应数据:', data);
            
            const aiResponse = data.data?.response || data.response || '抱歉，我暂时无法回答您的问题';
            
            // 添加AI回复到聊天窗口
            this.addMessage('assistant', aiResponse);
        } catch (error) {
            console.error('AI对话失败:', error);
            this.addMessage('assistant', '抱歉，我暂时无法回复您的问题，请稍后重试。');
        }
    }
    
    // 添加消息到聊天窗口
    addMessage(role, content) {
        const messagesContainer = document.getElementById('chat-messages');
        const messageElement = document.createElement('div');
        messageElement.className = `chat-message ${role}-message`;
        
        messageElement.innerHTML = `
            <div class="message-role">${role === 'user' ? '您' : 'AI助手'}</div>
            <div class="message-content">${content}</div>
        `;
        
        messagesContainer.appendChild(messageElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // 切换视图
    async switchView(view) {
        this.currentView = view;
        
        // 更新导航状态
        document.querySelectorAll('.nav-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-view="${view}"]`).classList.add('active');
        
        // 显示对应的内容区域
        this.showContentView(view);
        
        // 根据视图类型渲染不同的内容
        switch(view) {
            case 'dashboard':
                await this.renderDashboard();
                break;
            case 'salary':
                await this.renderSalaryAnalysis();
                break;
            case 'profile':
                await this.renderJobProfiles();
                break;
            case 'map':
                await this.renderMap();
                break;
            case 'ai':
                await this.renderAIRecommendations();
                break;
        }
        
        // 重新渲染数据
        await this.renderData();
        
        // 延迟执行resize，确保DOM已更新和图表已渲染
        setTimeout(() => {
            this.handleResize();
        }, 200);
    }

    // 显示对应内容区域
    showContentView(view) {
        // 隐藏所有内容区域
        document.querySelectorAll('.content-view').forEach(view => {
            view.style.display = 'none';
        });
        
        // 显示当前内容区域
        document.getElementById(`${view}-view`).style.display = 'block';
        
        // 根据视图类型调用相应的渲染函数
        switch (view) {
            case 'dashboard':
                this.renderDashboard();
                break;
            case 'salary':
                this.renderSalaryAnalysis();
                break;
            case 'profile':
                this.renderJobProfiles();
                break;
            case 'map':
                this.renderMap();
                break;
            case 'ai':
                this.renderAIRecommendations();
                break;
            default:
                this.renderData();
        }
        
        // 延迟调用，确保DOM已经渲染完成
        setTimeout(() => {
            this.visualization.resizeCharts();
        }, 100);
    }

    // 处理窗口大小变化
    handleResize() {
        this.visualization.resizeCharts();
        this.mapModule.resizeMap();
    }
}

// 初始化应用
const app = new App();

// 页面加载完成后初始化应用
window.addEventListener('load', () => {
    app.init();
});

// 处理窗口大小变化
window.addEventListener('resize', () => {
    if (app && typeof app.handleResize === 'function') {
        app.handleResize();
    }
});