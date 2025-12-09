import json
import os
import random

# 设置输出目录
OUTPUT_DIR = r'e:\可视化\实验\bank\data'
os.makedirs(OUTPUT_DIR, exist_ok=True)

# 生成模拟城市数据
cities = ["北京", "上海", "广州", "深圳", "杭州", "成都", "武汉", "西安", "南京", "重庆"]

# 生成模拟行业数据
industries = ["互联网", "人工智能", "金融科技", "电子商务", "游戏", "教育科技", "医疗健康", "企业服务", "云计算", "大数据"]

# 生成模拟岗位类型
job_types = ["后端开发", "前端开发", "移动开发", "人工智能", "测试", "运维", "产品经理", "UI/UX设计", "数据分析师", "大模型相关"]

# 生成模拟经验要求
experiences = ["应届毕业生", "1-3年", "3-5年", "5-10年", "10年以上", "经验不限"]

# 生成模拟学历要求
educations = ["高中及以下", "大专", "本科", "硕士", "博士"]

# 生成模拟公司规模
company_sizes = ["15人以下", "15-50人", "50-100人", "100-500人", "500-2000人", "2000人以上"]

# 生成模拟融资阶段
finance_stages = ["未融资", "天使轮", "A轮", "B轮", "C轮", "D轮及以上", "上市公司", "融资未公开"]

# 生成模拟大模型岗位数据
def generate_ai_jobs():
    ai_jobs = []
    ai_job_titles = [
        "AIGC算法工程师", "大模型开发工程师", "AI产品经理", "机器学习工程师", "自然语言处理工程师",
        "计算机视觉工程师", "深度学习工程师", "AI架构师", "大模型应用开发", "AIGC研究员"
    ]
    
    for i in range(500):  # 生成500条模拟数据
        low_salary = random.randint(15, 70) * 1000  # 15k-70k
        high_salary = random.randint(low_salary // 1000 + 5, 90) * 1000  # 高5k-90k
        avg_salary = (low_salary + high_salary) / 2
        
        job = {
            "job_name": random.choice(ai_job_titles),
            "city": random.choice(cities),
            "district": random.choice(["朝阳区", "海淀区", "浦东新区", "天河区", "南山区", "西湖区"]),
            "low_salary": low_salary,
            "high_salary": high_salary,
            "avg_salary": avg_salary,
            "experience": random.choice(experiences),
            "education": random.choice(["本科", "硕士", "博士"]),
            "job_tags": "人工智能,大模型,AIGC,深度学习",
            "company_name": f"AI科技公司{i+1}",
            "industry": "人工智能",
            "company_size": random.choice(company_sizes),
            "finance_stage": random.choice(finance_stages),
            "job_type": "大模型相关"
        }
        ai_jobs.append(job)
    
    return ai_jobs

# 生成模拟IT岗位数据
def generate_it_jobs():
    it_jobs = []
    it_job_titles = {
        "后端开发": ["Java开发工程师", "Python开发工程师", "Go开发工程师", "PHP开发工程师", "C++开发工程师"],
        "前端开发": ["前端开发工程师", "Vue开发工程师", "React开发工程师", "Web前端工程师", "全栈开发工程师"],
        "移动开发": ["iOS开发工程师", "Android开发工程师", "Flutter开发工程师", "React Native开发工程师"],
        "人工智能": ["机器学习工程师", "深度学习工程师", "自然语言处理工程师", "计算机视觉工程师"],
        "测试": ["测试工程师", "自动化测试工程师", "性能测试工程师", "QA工程师"],
        "运维": ["运维工程师", "DevOps工程师", "Linux运维工程师", "云计算工程师"],
        "产品经理": ["产品经理", "AI产品经理", "数据产品经理", "B端产品经理", "C端产品经理"],
        "UI/UX设计": ["UI设计师", "UX设计师", "交互设计师", "产品设计师"],
        "数据分析师": ["数据分析师", "大数据分析师", "商业分析师", "数据挖掘工程师"]
    }
    
    for i in range(2000):  # 生成2000条模拟数据
        job_type = random.choice(list(it_job_titles.keys()))
        low_salary = random.randint(8, 50) * 1000  # 8k-50k
        high_salary = random.randint(low_salary // 1000 + 3, 70) * 1000  # 高3k-70k
        avg_salary = (low_salary + high_salary) / 2
        
        job = {
            "job_name": random.choice(it_job_titles[job_type]),
            "city": random.choice(cities),
            "district": random.choice(["朝阳区", "海淀区", "浦东新区", "天河区", "南山区", "西湖区"]),
            "low_salary": low_salary,
            "high_salary": high_salary,
            "avg_salary": avg_salary,
            "experience": random.choice(experiences),
            "education": random.choice(educations),
            "company_name": f"科技公司{i+1}",
            "industry": random.choice(industries),
            "company_size": random.choice(company_sizes),
            "finance_stage": random.choice(finance_stages),
            "job_type": job_type,
            "category": job_type
        }
        it_jobs.append(job)
    
    return it_jobs

# 生成统计数据
def generate_statistics(ai_jobs, it_jobs):
    all_jobs = ai_jobs + it_jobs
    
    # 按城市统计岗位数量和平均薪资
    city_stats = {}
    for job in all_jobs:
        city = job['city']
        if city not in city_stats:
            city_stats[city] = {
                'count': 0,
                'total_salary': 0,
                'jobs': []
            }
        city_stats[city]['count'] += 1
        city_stats[city]['total_salary'] += job['avg_salary']
        city_stats[city]['jobs'].append(job)
    
    for city in city_stats:
        city_stats[city]['avg_salary'] = city_stats[city]['total_salary'] / city_stats[city]['count']
        del city_stats[city]['total_salary']
    
    # 按行业统计
    industry_stats = {}
    for job in all_jobs:
        industry = job['industry']
        if industry not in industry_stats:
            industry_stats[industry] = {
                'count': 0,
                'total_salary': 0
            }
        industry_stats[industry]['count'] += 1
        industry_stats[industry]['total_salary'] += job['avg_salary']
    
    for industry in industry_stats:
        industry_stats[industry]['avg_salary'] = industry_stats[industry]['total_salary'] / industry_stats[industry]['count']
        del industry_stats[industry]['total_salary']
    
    # 按岗位类型统计
    job_type_stats = {}
    for job in all_jobs:
        job_type = job['job_type']
        if job_type not in job_type_stats:
            job_type_stats[job_type] = {
                'count': 0,
                'total_salary': 0
            }
        job_type_stats[job_type]['count'] += 1
        job_type_stats[job_type]['total_salary'] += job['avg_salary']
    
    for job_type in job_type_stats:
        job_type_stats[job_type]['avg_salary'] = job_type_stats[job_type]['total_salary'] / job_type_stats[job_type]['count']
        del job_type_stats[job_type]['total_salary']
    
    # 按经验统计
    experience_stats = {}
    for job in all_jobs:
        experience = job['experience']
        if experience not in experience_stats:
            experience_stats[experience] = {
                'count': 0,
                'total_salary': 0
            }
        experience_stats[experience]['count'] += 1
        experience_stats[experience]['total_salary'] += job['avg_salary']
    
    for exp in experience_stats:
        experience_stats[exp]['avg_salary'] = experience_stats[exp]['total_salary'] / experience_stats[exp]['count']
        del experience_stats[exp]['total_salary']
    
    # 按学历统计
    education_stats = {}
    for job in all_jobs:
        education = job['education']
        if education not in education_stats:
            education_stats[education] = {
                'count': 0,
                'total_salary': 0
            }
        education_stats[education]['count'] += 1
        education_stats[education]['total_salary'] += job['avg_salary']
    
    for edu in education_stats:
        education_stats[edu]['avg_salary'] = education_stats[edu]['total_salary'] / education_stats[edu]['count']
        del education_stats[edu]['total_salary']
    
    return {
        'city_stats': city_stats,
        'industry_stats': industry_stats,
        'job_type_stats': job_type_stats,
        'experience_stats': experience_stats,
        'education_stats': education_stats
    }

if __name__ == '__main__':
    print("开始生成模拟数据...")
    
    # 生成模拟大模型岗位数据
    ai_jobs = generate_ai_jobs()
    
    # 生成模拟IT岗位数据
    it_jobs = generate_it_jobs()
    
    # 生成统计数据
    stats_data = generate_statistics(ai_jobs, it_jobs)
    
    # 保存数据
    with open(os.path.join(OUTPUT_DIR, 'ai_jobs.json'), 'w', encoding='utf-8') as f:
        json.dump(ai_jobs, f, ensure_ascii=False, indent=2)
    
    with open(os.path.join(OUTPUT_DIR, 'lagou_jobs.json'), 'w', encoding='utf-8') as f:
        json.dump(it_jobs, f, ensure_ascii=False, indent=2)
    
    with open(os.path.join(OUTPUT_DIR, 'statistics.json'), 'w', encoding='utf-8') as f:
        json.dump(stats_data, f, ensure_ascii=False, indent=2)
    
    print(f"模拟数据生成完成！")
    print(f"- 大模型岗位: {len(ai_jobs)} 条")
    print(f"- IT类岗位: {len(it_jobs)} 条")
    print(f"- 总岗位数: {len(ai_jobs) + len(it_jobs)} 条")