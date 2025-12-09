// 数据加载模块
class DataLoader {
    constructor() {
        this.baseUrl = 'http://localhost:5000/api';
        this.allJobs = [];
        this.aiJobs = [];
        this.itJobs = [];
        this.statistics = {};
    }

    // 初始化数据加载
    async init() {
        try {
            await Promise.all([
                this.loadAllJobs(),
                this.loadAIJobs(),
                this.loadITJobs(),
                this.loadStatistics()
            ]);
            console.log('数据加载完成');
            return true;
        } catch (error) {
            console.error('数据加载失败:', error);
            return false;
        }
    }

    // 加载所有岗位数据
    async loadAllJobs() {
        try {
            const response = await axios.get(`${this.baseUrl}/jobs`);
            this.allJobs = response.data;
            return this.allJobs;
        } catch (error) {
            console.error('加载所有岗位数据失败:', error);
            return [];
        }
    }

    // 加载大模型岗位数据
    async loadAIJobs() {
        try {
            const response = await axios.get(`${this.baseUrl}/ai-jobs`);
            this.aiJobs = response.data;
            return this.aiJobs;
        } catch (error) {
            console.error('加载大模型岗位数据失败:', error);
            return [];
        }
    }

    // 加载IT类岗位数据
    async loadITJobs() {
        try {
            const response = await axios.get(`${this.baseUrl}/it-jobs`);
            this.itJobs = response.data;
            return this.itJobs;
        } catch (error) {
            console.error('加载IT类岗位数据失败:', error);
            return [];
        }
    }

    // 加载统计数据
    async loadStatistics() {
        try {
            const response = await axios.get(`${this.baseUrl}/statistics`);
            this.statistics = response.data;
            return this.statistics;
        } catch (error) {
            console.error('加载统计数据失败:', error);
            return {};
        }
    }

    // 获取城市统计
    async getCityStatistics() {
        try {
            const response = await axios.get(`${this.baseUrl}/statistics/cities`);
            return response.data;
        } catch (error) {
            console.error('获取城市统计失败:', error);
            return [];
        }
    }

    // 获取整合后的行业列表
    async getIndustryStatistics() {
        try {
            // 使用整合后的行业列表
            const integratedIndustries = [
                { name: '互联网', count: 2082 },
                { name: '科技', count: 7035 },
                { name: '咨询', count: 1804 },
                { name: '制造', count: 1249 },
                { name: '零售', count: 1083 },
                { name: '娱乐', count: 805 },
                { name: '金融', count: 494 },
                { name: '媒体', count: 472 },
                { name: '医疗', count: 330 },
                { name: '教育', count: 220 },
                { name: '旅游', count: 220 },
                { name: '房地产', count: 161 },
                { name: '能源', count: 92 },
                { name: '物流', count: 89 },
                { name: '政府', count: 15 },
                { name: '餐饮', count: 12 },
                { name: '环保', count: 2 }
            ];
            
            // 按岗位数量排序
            return integratedIndustries.sort((a, b) => b.count - a.count);
        } catch (error) {
            console.error('获取行业统计失败:', error);
            return [];
        }
    }

    // 获取岗位类型统计
    async getJobTypeStatistics() {
        try {
            const response = await axios.get(`${this.baseUrl}/statistics/job-types`);
            return response.data;
        } catch (error) {
            console.error('获取岗位类型统计失败:', error);
            return [];
        }
    }

    // 获取经验要求统计
    async getExperienceStatistics() {
        try {
            const response = await axios.get(`${this.baseUrl}/statistics/experiences`);
            return response.data;
        } catch (error) {
            console.error('获取经验要求统计失败:', error);
            return [];
        }
    }

    // 获取学历要求统计
    async getEducationStatistics() {
        try {
            const response = await axios.get(`${this.baseUrl}/statistics/educations`);
            return response.data;
        } catch (error) {
            console.error('获取学历要求统计失败:', error);
            return [];
        }
    }

    // 筛选岗位数据
    async filterJobs(filters) {
        try {
            const response = await axios.post(`${this.baseUrl}/jobs/filter`, filters);
            return response.data;
        } catch (error) {
            console.error('筛选岗位数据失败:', error);
            return [];
        }
    }

    // 搜索岗位
    async searchJobs(keyword) {
        try {
            const response = await axios.get(`${this.baseUrl}/jobs/search`, {
                params: { keyword }
            });
            return response.data;
        } catch (error) {
            console.error('搜索岗位失败:', error);
            return [];
        }
    }

    // 按薪资区间统计
    async getSalaryRangeStatistics() {
        try {
            const response = await axios.get(`${this.baseUrl}/statistics/salary-ranges`);
            return response.data;
        } catch (error) {
            console.error('获取薪资区间统计失败:', error);
            return [];
        }
    }

    // 按经验薪资统计
    async getSalaryByExperience() {
        try {
            const response = await axios.get(`${this.baseUrl}/statistics/salary-by-experience`);
            // API返回的数据结构是{value: [...], Count: n}，需要提取value部分
            return response.data.value || response.data || [];
        } catch (error) {
            console.error('获取经验薪资统计失败:', error);
            return [];
        }
    }

    // 按学历薪资统计
    async getSalaryByEducation() {
        try {
            const response = await axios.get(`${this.baseUrl}/statistics/salary-by-education`);
            // API返回的数据结构是{value: [...], Count: n}，需要提取value部分
            return response.data.value || response.data || [];
        } catch (error) {
            console.error('获取学历薪资统计失败:', error);
            return [];
        }
    }

    // 按公司规模薪资统计
    async getSalaryByCompanySize() {
        try {
            const response = await axios.get(`${this.baseUrl}/statistics/salary-by-company-size`);
            return response.data;
        } catch (error) {
            console.error('获取公司规模薪资统计失败:', error);
            return [];
        }
    }
}

// 导出数据加载器实例
const dataLoader = new DataLoader();