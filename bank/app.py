from flask import Flask, request, jsonify
import json
import os
import random
from zhipuai import ZhipuAI

# 初始化智谱AI客户端
ZHI_PU_API_KEY = "55929687a00043b494eed61038dde5dd.wMLgkzSyNEFBYBY3"
client = ZhipuAI(api_key=ZHI_PU_API_KEY)

app = Flask(__name__)

# 设置数据目录
DATA_DIR = r'e:\可视化\实验\bank\data'

# 辅助函数：计算岗位薪资（统一处理两种数据格式）
def calculate_job_salary(job):
    """计算岗位薪资，支持两种数据格式：
    - AI jobs: 使用avg_salary字段（单位：元）
    - Lagou jobs: 使用salary字段（字符串格式，如"15k-20k"）
    返回薪资值（单位：k）
    """
    try:
        # 处理AI jobs的数据格式
        if 'avg_salary' in job and job['avg_salary'] is not None:
            return job['avg_salary'] / 1000  # 转换为k单位
        # 处理Lagou jobs的数据格式
        elif 'salary' in job and job['salary']:
            salary_str = job['salary']
            if '-' in salary_str:
                # 处理范围薪资，如"15k-20k"
                min_str, max_str = salary_str.split('-')
                min_salary = float(min_str.replace('k', '').replace('K', ''))
                max_salary = float(max_str.replace('k', '').replace('K', ''))
                return (min_salary + max_salary) / 2  # 取平均值
            else:
                # 处理单一薪资值，如"20k"
                return float(salary_str.replace('k', '').replace('K', ''))
        else:
            return 0
    except Exception as e:
        # 处理解析错误
        print(f"薪资解析错误: {e}, job: {job}")
        return 0

# 加载数据
@app.before_first_request
def load_data():
    global ai_jobs, lagou_jobs, statistics
    
    with open(os.path.join(DATA_DIR, 'ai_jobs.json'), 'r', encoding='utf-8') as f:
        ai_jobs = json.load(f)
    
    with open(os.path.join(DATA_DIR, 'lagou_jobs.json'), 'r', encoding='utf-8') as f:
        lagou_jobs = json.load(f)
    
    with open(os.path.join(DATA_DIR, 'statistics.json'), 'r', encoding='utf-8') as f:
        statistics = json.load(f)

# 跨域支持
@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response

# 获取所有岗位数据
@app.route('/api/all_jobs', methods=['GET'])
@app.route('/api/jobs', methods=['GET'])
def get_all_jobs():
    all_jobs = ai_jobs + lagou_jobs
    return jsonify(all_jobs)

# 获取大模型相关岗位数据
@app.route('/api/ai_jobs', methods=['GET'])
@app.route('/api/ai-jobs', methods=['GET'])
def get_ai_jobs():
    return jsonify(ai_jobs)

# 获取IT类岗位数据
@app.route('/api/it_jobs', methods=['GET'])
@app.route('/api/it-jobs', methods=['GET'])
def get_it_jobs():
    return jsonify(lagou_jobs)

# 获取统计数据
@app.route('/api/statistics', methods=['GET'])
def get_statistics():
    return jsonify(statistics)

# 获取城市统计数据
@app.route('/api/statistics/cities', methods=['GET'])
def get_city_statistics():
    # 将城市统计从对象转换为前端需要的数组格式
    city_list = []
    for city, stats in statistics['city_stats'].items():
        city_list.append({
            'name': city,
            'value': stats['count'],
            'count': stats['count'],
            'avg_salary': stats['avg_salary']
        })
    return jsonify(city_list)

# 获取行业统计数据
@app.route('/api/statistics/industries', methods=['GET'])
def get_industry_statistics():
    # 将行业统计从对象转换为前端需要的数组格式
    industry_list = []
    for industry, stats in statistics['industry_stats'].items():
        industry_list.append({
            'name': industry,
            'value': stats['count'],
            'count': stats['count'],
            'avg_salary': stats['avg_salary']
        })
    return jsonify(industry_list)

# 获取岗位类型统计数据
@app.route('/api/statistics/job_types', methods=['GET'])
@app.route('/api/statistics/job-types', methods=['GET'])
def get_job_type_statistics():
    # 将岗位类型统计从对象转换为前端需要的数组格式
    job_type_list = []
    for job_type, stats in statistics['job_type_stats'].items():
        job_type_list.append({
            'name': job_type,
            'type': job_type,
            'value': stats['count'],
            'count': stats['count'],
            'avg_salary': stats['avg_salary']
        })
    return jsonify(job_type_list)

# 获取经验统计数据
@app.route('/api/statistics/experiences', methods=['GET'])
@app.route('/api/statistics/experience', methods=['GET'])
def get_experience_statistics():
    # 将经验统计从对象转换为前端需要的数组格式
    experience_list = []
    for experience, stats in statistics['experience_stats'].items():
        experience_list.append({
            'name': experience,
            'experience': experience,
            'value': stats['count'],
            'count': stats['count'],
            'avg_salary': stats['avg_salary']
        })
    return jsonify(experience_list)

# 获取学历统计数据
@app.route('/api/statistics/educations', methods=['GET'])
@app.route('/api/statistics/education', methods=['GET'])
def get_education_statistics():
    # 将学历统计从对象转换为前端需要的数组格式
    education_list = []
    for education, stats in statistics['education_stats'].items():
        education_list.append({
            'name': education,
            'education': education,
            'value': stats['count'],
            'count': stats['count'],
            'avg_salary': stats['avg_salary']
        })
    return jsonify(education_list)

# 获取薪资区间统计数据
@app.route('/api/statistics/salary-ranges', methods=['GET'])
def get_salary_range_statistics():
    # 检查统计数据中是否有薪资区间统计
    if 'salary_range_stats' in statistics:
        # 将薪资区间统计从对象转换为前端需要的数组格式
        salary_range_list = []
        for salary_range, stats in statistics['salary_range_stats'].items():
            salary_range_list.append({
                'name': salary_range,
                'range': salary_range,
                'value': stats['count'],
                'count': stats['count'],
                'avg_salary': stats['avg_salary']
            })
        return jsonify(salary_range_list)
    else:
        # 如果没有薪资区间统计，生成默认数据
        default_ranges = ['0-5K', '5-10K', '10-15K', '15-20K', '20-30K', '30K+']
        default_data = []
        for range in default_ranges:
            default_data.append({
                'name': range,
                'range': range,
                'value': 0,
                'count': 0,
                'avg_salary': 0
            })
        return jsonify(default_data)

# 获取按工作经验的薪资统计
@app.route('/api/statistics/salary-by-experience', methods=['GET'])
def get_salary_by_experience():
    """获取按工作经验的薪资统计"""
    try:
        # 获取所有工作数据
        jobs = ai_jobs + lagou_jobs
        experience_salary = {}
        experience_count = {}
        
        # 遍历所有工作，计算平均薪资
        for job in jobs:
            # 处理AI jobs和Lagou jobs的不同字段名
            if 'experience' in job and 'avg_salary' in job and job['avg_salary'] is not None:
                # AI jobs数据结构
                experience = job['experience']
                avg_salary = job['avg_salary'] / 1000  # 转换为k单位
            elif 'workYear' in job and 'salary' in job:
                # Lagou jobs数据结构
                if not job['workYear'] or not job['salary']:
                    continue
                    
                experience = job['workYear']
                salary_range = job['salary']
                
                # 解析薪资范围，计算平均值
                try:
                    if '-' in salary_range:
                        min_salary, max_salary = salary_range.split('-')
                        min_salary = float(min_salary.replace('k', '').replace('K', '').replace('\uff1a', ''))
                        max_salary = float(max_salary.replace('k', '').replace('K', '').replace('\uff1a', ''))
                        avg_salary = (min_salary + max_salary) / 2
                    else:
                        # 处理只有一个薪资值的情况
                        avg_salary = float(salary_range.replace('k', '').replace('K', '').replace('\uff1a', ''))
                except Exception as e:
                    continue
            else:
                # 跳过字段不完整的记录
                continue
            
            # 累加薪资和计数
            if experience in experience_salary:
                experience_salary[experience] += avg_salary
                experience_count[experience] += 1
            else:
                experience_salary[experience] = avg_salary
                experience_count[experience] = 1
        
        # 计算平均薪资
        formatted_data = []
        for experience in experience_salary:
            formatted_data.append({
                'experience': experience,
                'avg_salary': round(experience_salary[experience] / experience_count[experience], 2)
            })
        
        return jsonify(formatted_data), 200
    except Exception as e:
        print(f"Error in get_salary_by_experience: {e}")
        return jsonify([]), 500

# 获取按学历的薪资统计
@app.route('/api/statistics/salary-by-education', methods=['GET'])
def get_salary_by_education():
    """获取按学历的薪资统计"""
    try:
        # 获取所有工作数据
        jobs = ai_jobs + lagou_jobs
        education_salary = {}
        education_count = {}
        
        # 遍历所有工作，计算平均薪资
        for job in jobs:
            # 处理AI jobs和Lagou jobs的不同字段名
            if 'education' in job and 'avg_salary' in job and job['avg_salary'] is not None:
                # AI jobs数据结构
                education = job['education']
                avg_salary = job['avg_salary'] / 1000  # 转换为k单位
            elif 'education' in job and 'salary' in job:
                # Lagou jobs数据结构
                if not job['education'] or not job['salary']:
                    continue
                    
                education = job['education']
                salary_range = job['salary']
                
                # 解析薪资范围，计算平均值
                try:
                    if '-' in salary_range:
                        min_salary, max_salary = salary_range.split('-')
                        min_salary = float(min_salary.replace('k', '').replace('K', '').replace('\uff1a', ''))
                        max_salary = float(max_salary.replace('k', '').replace('K', '').replace('\uff1a', ''))
                        avg_salary = (min_salary + max_salary) / 2
                    else:
                        # 处理只有一个薪资值的情况
                        avg_salary = float(salary_range.replace('k', '').replace('K', '').replace('\uff1a', ''))
                except Exception as e:
                    continue
            else:
                # 跳过字段不完整的记录
                continue
            
            # 累加薪资和计数
            if education in education_salary:
                education_salary[education] += avg_salary
                education_count[education] += 1
            else:
                education_salary[education] = avg_salary
                education_count[education] = 1
        
        # 计算平均薪资
        formatted_data = []
        for education in education_salary:
            formatted_data.append({
                'education': education,
                'avg_salary': round(education_salary[education] / education_count[education], 2)
            })
        
        return jsonify(formatted_data), 200
    except Exception as e:
        print(f"Error in get_salary_by_education: {e}")
        return jsonify([]), 500

# 筛选岗位数据
@app.route('/api/jobs/filter', methods=['POST'])
def filter_jobs():
    data = request.get_json()
    all_jobs = ai_jobs + lagou_jobs
    
    # 应用筛选条件
    filtered_jobs = all_jobs
    
    # 城市筛选
    if 'city' in data and data['city']:
        filtered_jobs = [job for job in filtered_jobs if job.get('city') == data['city']]
    
    # 岗位类型筛选
    if 'job_type' in data and data['job_type']:
        filtered_jobs = [job for job in filtered_jobs if job.get('job_type') == data['job_type']]
    
    # 经验筛选
    if 'experience' in data and data['experience']:
        filtered_jobs = [job for job in filtered_jobs if job.get('experience') == data['experience']]
    
    # 学历筛选
    if 'education' in data and data['education']:
        filtered_jobs = [job for job in filtered_jobs if job.get('education') == data['education']]
    
    # 薪资范围筛选
    if 'min_salary' in data and data['min_salary']:
        min_salary = float(data['min_salary'])
        filtered_jobs = [job for job in filtered_jobs if calculate_job_salary(job) >= min_salary]
    
    if 'max_salary' in data and data['max_salary']:
        max_salary = float(data['max_salary'])
        filtered_jobs = [job for job in filtered_jobs if calculate_job_salary(job) <= max_salary]
    
    # 行业筛选（使用映射后的行业名称）
    if 'industry' in data and data['industry']:
        # 行业映射表
        industry_mapping = {
            '互联网': ['互联网', 'IT互联网', '互联网/IT', '互联网科技', '互联网/电商', '移动互联网', 'web', 'internet', 'online'],
            '科技': ['科技', '技术', 'ai', '人工智能', '大数据', '数据', '云计算', '云服务', '网络安全', '信息安全', '区块链', '元宇宙', '虚拟现实', 'ar', 'vr', 'iot', '物联网', '计算机软件', '软件服务'],
            '咨询': ['咨询', '顾问', '企业服务', '人力资源', '管理', 'consulting', 'IT技术服务｜咨询', '软件服务｜咨询', '专业服务｜咨询', '软件服务｜咨询,数据服务｜咨询', '软件服务｜咨询,IT技术服务｜咨询'],
            '制造': ['制造', '工业', '工厂', '生产', '机械', '电子', '汽车', '航空', '航天', '新能源', '制造业', '电子制造', '机械制造', '汽车制造', '航空航天', '通信设备', '智能硬件'],
            '零售': ['零售', '电商', '电子商务', '贸易', 'shop', 'retail', 'ecommerce', '电商平台', '电商平台,内容社区'],
            '娱乐': ['娱乐', '游戏', '体育', '影视', '音乐', 'entertainment', 'game', 'sport'],
            '金融': ['金融', '银行', '证券', '保险', '投资', '基金', '信托', '资产', 'fintech', '科技金融', '金融业'],
            '媒体': ['媒体', '广告', '营销', '宣传', 'media', 'advertising', 'marketing', '内容资讯', '短视频', '内容社区', '内容资讯,短视频'],
            '医疗': ['医疗', '健康', '医药', '医院', '生物', '制药', '医疗器械', 'healthcare', '医疗健康', '生物医药'],
            '教育': ['教育', '培训', '学习', '在线教育', 'edu', 'learning'],
            '旅游': ['旅游', '出行', '酒店', '住宿', 'travel', 'hotel', 'tourism'],
            '房地产': ['房地产', '建筑', '物业', '房产', 'real estate', 'construction'],
            '能源': ['能源', '电力', '石油', '天然气', 'energy', 'power'],
            '物流': ['物流', '运输', '快递', '配送', 'logistics', 'shipping', '网络通信'],
            '政府': ['政府', '政务', 'public sector', 'government'],
            '餐饮': ['餐饮', '食品', '饮料', '饭店', 'restaurant', 'food', 'beverage'],
            '环保': ['环保', '环境', '绿色', 'sustainability', 'environmental']
        }
        
        if data['industry'] in industry_mapping:
            keywords = industry_mapping[data['industry']]
            filtered_jobs = [job for job in filtered_jobs if any(keyword.lower() in job.get('industry', '').lower() for keyword in keywords)]
    
    return jsonify(filtered_jobs)

# 搜索岗位
@app.route('/api/jobs/search', methods=['GET'])
def search_jobs():
    keyword = request.args.get('keyword', '')
    if not keyword:
        return jsonify([])
    
    all_jobs = ai_jobs + lagou_jobs
    filtered_jobs = [job for job in all_jobs if keyword.lower() in job.get('job_name', '').lower() or keyword.lower() in job.get('company_name', '').lower()]
    
    return jsonify(filtered_jobs[:100])  # 限制返回100条结果

# 基于筛选条件推荐最佳岗位
@app.route('/recommend_jobs', methods=['POST'])
def recommend_jobs():
    try:
        data = request.get_json()
        print(f"Received recommendation request: {data}")  # 添加日志
        all_jobs = ai_jobs + lagou_jobs
        
        # 应用筛选条件
        filtered_jobs = all_jobs
        
        # 城市筛选
        if 'city' in data and data['city']:
            filtered_jobs = [job for job in filtered_jobs if job.get('city') == data['city']]
            print(f"Filtered by city {data['city']}, got {len(filtered_jobs)} jobs")
        
        # 岗位类型筛选
        if 'jobType' in data and data['jobType']:
            filtered_jobs = [job for job in filtered_jobs if job.get('job_type') == data['jobType']]
            print(f"Filtered by jobType {data['jobType']}, got {len(filtered_jobs)} jobs")
        
        # 经验筛选
        if 'experience' in data and data['experience']:
            filtered_jobs = [job for job in filtered_jobs if job.get('experience') == data['experience']]
            print(f"Filtered by experience {data['experience']}, got {len(filtered_jobs)} jobs")
        
        # 学历筛选
        if 'education' in data and data['education']:
            filtered_jobs = [job for job in filtered_jobs if job.get('education') == data['education']]
            print(f"Filtered by education {data['education']}, got {len(filtered_jobs)} jobs")
        
        # 薪资范围筛选
        if 'salaryMin' in data and data['salaryMin']:
            min_salary = float(data['salaryMin'])
            filtered_jobs = [job for job in filtered_jobs if calculate_job_salary(job) >= min_salary]
            print(f"Filtered by min_salary {data['salaryMin']}, got {len(filtered_jobs)} jobs")
        
        if 'salaryMax' in data and data['salaryMax']:
            max_salary = float(data['salaryMax'])
            filtered_jobs = [job for job in filtered_jobs if calculate_job_salary(job) <= max_salary]
            print(f"Filtered by max_salary {data['salaryMax']}, got {len(filtered_jobs)} jobs")
        
        # 行业筛选
        if 'industry' in data and data['industry']:
            filtered_jobs = [job for job in filtered_jobs if data['industry'] in job.get('industry', '')]
            print(f"Filtered by industry {data['industry']}, got {len(filtered_jobs)} jobs")
        
        # 关键词搜索
        if 'keywords' in data and data['keywords']:
            keyword = data['keywords'].lower()
            filtered_jobs = [job for job in filtered_jobs if keyword in job.get('job_name', '').lower() or keyword in job.get('company_name', '').lower()]
            print(f"Filtered by keywords {data['keywords']}, got {len(filtered_jobs)} jobs")
        
        # 对筛选结果进行排序（薪资从高到低）
        filtered_jobs.sort(key=lambda x: calculate_job_salary(x), reverse=True)
        
        # 增加随机性：从排序后的前20个岗位中随机选择4个
        import random
        random.seed()  # 使用系统时间作为随机种子
        
        # 如果筛选结果少于20个，就全部使用
        candidates = filtered_jobs[:20]
        if len(candidates) > 4:
            # 随机选择4个不同的岗位
            selected_indices = random.sample(range(len(candidates)), 4)
            selected_jobs = [candidates[i] for i in selected_indices]
        else:
            # 如果候选岗位不足4个，就全部返回
            selected_jobs = candidates
        
        # 格式化推荐结果
        recommended_jobs = []
        for job in selected_jobs:
            # 统一不同数据源的字段名
            job_name = job.get('job_name', job.get('positionName', '未知岗位'))
            company = job.get('company_name', job.get('companyFullName', '未知公司'))
            salary = job.get('salary', '')
            if not salary and 'avg_salary' in job and job['avg_salary']:
                # 将AI jobs的薪资转换为k单位字符串
                salary_value = job['avg_salary'] / 1000
                salary = f"{salary_value}k"
            
            recommended_job = {
                'name': job_name,
                'company': company,
                'salary': salary,
                'city': job.get('city', '未知城市'),
                'experience': job.get('experience', job.get('workYear', '经验不限')),
                'description': job.get('job_description', job.get('jobDetail', '暂无描述'))
            }
            recommended_jobs.append(recommended_job)
        
        print(f"Recommended {len(recommended_jobs)} jobs")
        return jsonify({"code": 200, "message": "推荐成功", "data": recommended_jobs})
    except Exception as e:
        print(f"Error in recommend_jobs: {str(e)}")
        return jsonify({"code": 500, "message": f"推荐失败: {str(e)}", "data": []})

@app.route('/ai_chat', methods=['POST'])
def ai_chat():
    try:
        data = request.get_json()
        user_message = data.get('message', '')
        print(f"Received AI chat request: {user_message}")  # 添加日志
        
        if not user_message:
            return jsonify({"code": 200, "message": "对话成功", "data": {"response": "请输入您的问题..."}}), 200
        
        # 调用智谱AI API获取回复 - 兼容zhipuai 2.0.1版本
        response = client.chat.completions.create(
            model="glm-4",
            messages=[
                {
                    "role": "system",
                    "content": "你是一位资深的职场顾问，专门为求职者提供岗位推荐和就业指导。请根据用户的问题提供专业、友好的回答。"
                },
                {
                    "role": "user",
                    "content": user_message
                }
            ],
            temperature=0.7,
            top_p=0.9
        )
        
        ai_response = response.choices[0].message.content
        print(f"AI response: {ai_response}")
        return jsonify({"code": 200, "message": "对话成功", "data": {"response": ai_response}})
    except Exception as e:
        import traceback
        print(f"Error in ai_chat: {str(e)}")
        print(f"Traceback: {traceback.format_exc()}")
        return jsonify({"code": 500, "message": f"对话失败: {str(e)}", "data": {"response": f"抱歉，我暂时无法回答您的问题：{str(e)}"}})

if __name__ == '__main__':
    print("后端API服务启动中...")
    print("数据加载完成，服务运行在 http://localhost:5000")
    app.run(host='0.0.0.0', port=5000, debug=True)