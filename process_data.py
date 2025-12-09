import pandas as pd
import json
import os

# 设置数据文件路径
DATA_DIR = r'e:\可视化\实验\data'
OUTPUT_DIR = r'e:\可视化\实验\bank\data'

# 创建输出目录
os.makedirs(OUTPUT_DIR, exist_ok=True)

# 处理薪资格式
def parse_salary(salary_str):
    if pd.isna(salary_str):
        return None, None, None
    
    # 处理包含年薪的情况，如"25-45k·15薪"
    annual_bonus = 12  # 默认12薪
    if '·' in salary_str:
        salary_part, bonus_part = salary_str.split('·')
        annual_bonus = int(bonus_part.replace('薪', ''))
    else:
        salary_part = salary_str
    
    # 提取薪资范围
    if '-' in salary_part:
        low, high = salary_part.split('-')
        low = low.replace('k', '')
        high = high.replace('k', '')
        try:
            low_salary = float(low) * 1000  # 转换为元
            high_salary = float(high) * 1000
            avg_salary = (low_salary + high_salary) / 2
            return low_salary, high_salary, avg_salary
        except:
            return None, None, None
    else:
        return None, None, None

# 处理地点信息
def parse_location(location_str):
    if pd.isna(location_str):
        return None, None
    
    # 处理"北京-朝阳区"这样的格式
    if '-' in location_str:
        city, district = location_str.split('-', 1)
        return city.strip(), district.strip()
    else:
        return location_str.strip(), None

# 处理经验要求
def parse_experience(experience_str):
    if pd.isna(experience_str):
        return "经验不限"
    
    experience_map = {
        "经验不限": "经验不限",
        "不限": "经验不限",
        "应届毕业生": "应届毕业生",
        "1年以下": "1年以下",
        "1-3年": "1-3年",
        "3-5年": "3-5年",
        "5-10年": "5-10年",
        "10年以上": "10年以上"
    }
    
    for key in experience_map:
        if key in experience_str:
            return experience_map[key]
    
    return "经验不限"

# 处理学历要求
def parse_education(education_str):
    if pd.isna(education_str):
        return "学历不限"
    
    education_map = {
        "学历不限": "学历不限",
        "高中及以下": "高中及以下",
        "大专": "大专",
        "本科": "本科",
        "硕士": "硕士",
        "博士": "博士"
    }
    
    for key in education_map:
        if key in education_str:
            return education_map[key]
    
    return "学历不限"

# 处理企业规模
def parse_company_size(size_str):
    if pd.isna(size_str):
        return "未知"
    
    size_map = {
        "未知": "未知",
        "少于15人": "微型",
        "15-50人": "小型",
        "50-99人": "小型",
        "100-499人": "中型",
        "500-999人": "中型",
        "1000-2000人": "大型",
        "2000人以上": "大型",
        "10000人以上": "超大型"
    }
    
    for key in size_map:
        if key in size_str:
            return size_map[key]
    
    return "未知"

# 处理大模型岗位数据
def process_ai_jobs():
    """
    处理大模型岗位信息数据
    """
    file_path = os.path.join(DATA_DIR, '大模型岗位信息.csv')
    
    print(f"尝试读取大模型岗位信息.csv文件: {file_path}")
    
    # 尝试不同的编码格式
    encodings = ['utf-8-sig', 'utf-8', 'gbk', 'gb2312']
    rows = []
    header = None
    
    for encoding in encodings:
        try:
            print(f"尝试编码: {encoding}")
            with open(file_path, 'r', encoding=encoding, errors='replace') as f:
                lines = f.readlines()
                
                if len(lines) == 0:
                    continue
                
                # 解析CSV格式
                import csv
                from io import StringIO
                
                # 替换可能的特殊字符
                cleaned_content = ''.join([line.replace('\ufeff', '') for line in lines])
                
                # 使用csv模块读取
                csv_reader = csv.reader(StringIO(cleaned_content))
                header = next(csv_reader)
                rows = list(csv_reader)
                
                print(f"使用编码 {encoding} 成功读取大模型岗位信息.csv，数据量: {len(rows)} 行")
                break
        except Exception as e:
            print(f"使用编码 {encoding} 失败: {e}")
            continue
    
    if not rows or not header:
        print("无法读取大模型岗位信息.csv文件")
        return []
    
    # 创建DataFrame
    df = pd.DataFrame(rows, columns=header)
    
    processed_data = []
    
    for _, row in df.iterrows():
        try:
            # 解析薪资
            low_salary, high_salary, avg_salary = parse_salary(row['岗位薪资'])
            
            # 解析地点
            city, district = parse_location(row['工作地点'])
            
            # 标准化其他字段
            experience = parse_experience(row['经验要求'])
            education = parse_education(row['学历要求'])
            company_size = parse_company_size(row['企业规模'])
            
            job_data = {
                'job_name': row['岗位名称'],
                'city': city,
                'district': district,
                'low_salary': low_salary,
                'high_salary': high_salary,
                'avg_salary': avg_salary,
                'experience': experience,
                'education': education,
                'job_tags': row['岗位标签'] if row['岗位标签'] != 'Unknown' else '',
                'company_name': row['企业名称'],
                'industry': row['企业行业'],
                'company_size': company_size,
                'finance_stage': row['融资状况'],
                'job_type': '大模型相关'
            }
            
            processed_data.append(job_data)
        except Exception as e:
            print(f"处理大模型岗位数据时出错: {e}")
            continue
    
    # 保存为JSON文件
    output_path = os.path.join(OUTPUT_DIR, 'ai_jobs.json')
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(processed_data, f, ensure_ascii=False, indent=2)
    
    print(f"大模型岗位数据处理完成，共 {len(processed_data)} 条记录")
    return processed_data

# 处理拉勾招聘数据（只处理IT类岗位）
def process_lagou_jobs():
    """
    处理拉勾招聘数据，筛选IT类岗位
    """
    file_path = os.path.join(DATA_DIR, '拉勾招聘.csv')
    
    print(f"尝试读取拉勾招聘.csv文件: {file_path}")
    
    # 尝试不同的编码格式
    encodings = ['utf-8-sig', 'utf-8', 'gbk', 'gb2312']
    rows = []
    header = None
    
    for encoding in encodings:
        try:
            print(f"尝试编码: {encoding}")
            with open(file_path, 'r', encoding=encoding, errors='replace') as f:
                lines = f.readlines()
                
                if len(lines) == 0:
                    continue
                
                # 解析CSV格式
                import csv
                from io import StringIO
                
                # 替换可能的特殊字符
                cleaned_content = ''.join([line.replace('\ufeff', '') for line in lines])
                
                # 使用csv模块读取
                csv_reader = csv.reader(StringIO(cleaned_content))
                header = next(csv_reader)
                rows = list(csv_reader)
                
                print(f"使用编码 {encoding} 成功读取拉勾招聘.csv，数据量: {len(rows)} 行")
                break
        except Exception as e:
            print(f"使用编码 {encoding} 失败: {e}")
            continue
    
    if not rows or not header:
        print("无法读取拉勾招聘.csv文件")
        return []
    
    # 创建DataFrame
    df = pd.DataFrame(rows, columns=header)
    
    # 筛选IT类岗位
    print(f"数据列名: {list(df.columns)}")
    
    # 检查是否有bigcategory和category列
    if 'bigcategory' in df.columns:
        print(f"bigcategory列的唯一值: {df['bigcategory'].unique()[:10]}")
    if 'category' in df.columns:
        print(f"category列的唯一值: {df['category'].unique()[:10]}")
    
    # 使用正确的列名进行筛选
    filtered_df = pd.DataFrame()
    
    # 首先尝试使用bigcategory列筛选
    if 'bigcategory' in df.columns:
        # 筛选互联网/IT相关的大分类
        filtered_df = df[df['bigcategory'].isin(['后端开发', '前端开发', '移动开发', '测试', '运维', '数据', '算法', '架构', '安全', '技术', '互联网/游戏/软件'])].copy()
        print(f"使用bigcategory筛选后的数据量: {len(filtered_df)} 行")
    
    # 如果结果为空，尝试使用category列筛选IT相关岗位
    if len(filtered_df) == 0 and 'category' in df.columns:
        print("使用bigcategory筛选结果为空，尝试使用category列")
        it_positions = ['后端开发', '前端开发', '移动开发', '游戏开发', '测试', '运维', '数据开发', '算法', '大数据开发', '人工智能', 'Java', 'Python', 'C++', 'PHP', 'Android', 'iOS', 'Web', '全栈', '架构师', '网络', '安全', 'DBA', '大数据', '云计算', '区块链']
        filtered_df = df[df['category'].isin(it_positions)].copy()
        print(f"使用category筛选后的数据量: {len(filtered_df)} 行")
    
    # 如果仍然为空，尝试使用positionName筛选
    if len(filtered_df) == 0 and 'positionName' in df.columns:
        print("使用bigcategory和category筛选结果为空，尝试使用positionName列")
        filtered_df = df[df['positionName'].str.contains('开发|工程师|程序员|运维|测试|架构|算法|数据|人工智能', na=False)].copy()
        print(f"使用positionName筛选后的数据量: {len(filtered_df)} 行")
    
    df = filtered_df
    
    processed_data = []
    
    for _, row in df.iterrows():
        try:
            # 解析薪资
            low_salary, high_salary, avg_salary = parse_salary(row['salary'])
            
            # 标准化其他字段
            experience = parse_experience(row['workYear'])
            education = parse_education(row['education'])
            company_size = parse_company_size(row['companySize'])
            
            job_data = {
                'job_name': row['positionName'],
                'city': row['city'],
                'district': row['district'] if 'district' in row else None,
                'low_salary': low_salary,
                'high_salary': high_salary,
                'avg_salary': avg_salary,
                'experience': experience,
                'education': education,
                'company_name': row['companyFullName'],
                'industry': row['industryField'],
                'company_size': company_size,
                'finance_stage': row['financeStage'] if 'financeStage' in row else None,
                'job_type': row['bigcategory'] if 'bigcategory' in row else 'IT类',
                'category': row['category'] if 'category' in row else None
            }
            
            processed_data.append(job_data)
        except Exception as e:
            print(f"处理拉勾招聘数据时出错: {e}")
            continue
    
    # 保存为JSON文件
    output_path = os.path.join(OUTPUT_DIR, 'lagou_jobs.json')
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(processed_data, f, ensure_ascii=False, indent=2)
    
    print(f"拉勾招聘IT类岗位数据处理完成，共 {len(processed_data)} 条记录")
    return processed_data

# 生成统计数据
def generate_statistics(ai_jobs, lagou_jobs):
    # 合并所有岗位数据
    all_jobs = ai_jobs + lagou_jobs
    
    # 按城市统计岗位数量和平均薪资
    city_stats = {}
    for job in all_jobs:
        if job['city'] and job['avg_salary']:
            if job['city'] not in city_stats:
                city_stats[job['city']] = {
                    'count': 0,
                    'total_salary': 0,
                    'jobs': []
                }
            city_stats[job['city']]['count'] += 1
            city_stats[job['city']]['total_salary'] += job['avg_salary']
            city_stats[job['city']]['jobs'].append(job)
    
    # 计算平均薪资
    for city in city_stats:
        city_stats[city]['avg_salary'] = city_stats[city]['total_salary'] / city_stats[city]['count']
        del city_stats[city]['total_salary']
    
    # 按行业统计
    industry_stats = {}
    for job in all_jobs:
        if job['industry']:
            if job['industry'] not in industry_stats:
                industry_stats[job['industry']] = {
                    'count': 0,
                    'total_salary': 0
                }
            industry_stats[job['industry']]['count'] += 1
            if job['avg_salary']:
                industry_stats[job['industry']]['total_salary'] += job['avg_salary']
    
    for industry in industry_stats:
        if industry_stats[industry]['count'] > 0:
            industry_stats[industry]['avg_salary'] = industry_stats[industry]['total_salary'] / industry_stats[industry]['count']
        del industry_stats[industry]['total_salary']
    
    # 按岗位类型统计
    job_type_stats = {}
    for job in all_jobs:
        if job['job_type']:
            if job['job_type'] not in job_type_stats:
                job_type_stats[job['job_type']] = {
                    'count': 0,
                    'total_salary': 0
                }
            job_type_stats[job['job_type']]['count'] += 1
            if job['avg_salary']:
                job_type_stats[job['job_type']]['total_salary'] += job['avg_salary']
    
    for job_type in job_type_stats:
        if job_type_stats[job_type]['count'] > 0:
            job_type_stats[job_type]['avg_salary'] = job_type_stats[job_type]['total_salary'] / job_type_stats[job_type]['count']
        del job_type_stats[job_type]['total_salary']
    
    # 按经验统计
    experience_stats = {}
    for job in all_jobs:
        if job['experience']:
            if job['experience'] not in experience_stats:
                experience_stats[job['experience']] = {
                    'count': 0,
                    'total_salary': 0
                }
            experience_stats[job['experience']]['count'] += 1
            if job['avg_salary']:
                experience_stats[job['experience']]['total_salary'] += job['avg_salary']
    
    for exp in experience_stats:
        if experience_stats[exp]['count'] > 0:
            experience_stats[exp]['avg_salary'] = experience_stats[exp]['total_salary'] / experience_stats[exp]['count']
        del experience_stats[exp]['total_salary']
    
    # 按学历统计
    education_stats = {}
    for job in all_jobs:
        if job['education']:
            if job['education'] not in education_stats:
                education_stats[job['education']] = {
                    'count': 0,
                    'total_salary': 0
                }
            education_stats[job['education']]['count'] += 1
            if job['avg_salary']:
                education_stats[job['education']]['total_salary'] += job['avg_salary']
    
    for edu in education_stats:
        if education_stats[edu]['count'] > 0:
            education_stats[edu]['avg_salary'] = education_stats[edu]['total_salary'] / education_stats[edu]['count']
        del education_stats[edu]['total_salary']
    
    # 保存统计数据
    stats_data = {
        'city_stats': city_stats,
        'industry_stats': industry_stats,
        'job_type_stats': job_type_stats,
        'experience_stats': experience_stats,
        'education_stats': education_stats
    }
    
    output_path = os.path.join(OUTPUT_DIR, 'statistics.json')
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(stats_data, f, ensure_ascii=False, indent=2)
    
    print("统计数据生成完成")
    return stats_data

if __name__ == '__main__':
    print("开始处理数据...")
    
    # 处理大模型岗位数据
    ai_jobs = process_ai_jobs()
    
    # 处理拉勾招聘数据（IT类）
    lagou_jobs = process_lagou_jobs()
    
    # 生成统计数据
    generate_statistics(ai_jobs, lagou_jobs)
    
    print("数据处理完成！")