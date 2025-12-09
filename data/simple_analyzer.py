import csv
import re
from collections import defaultdict, Counter

# 读取大模型岗位信息文件（使用gbk编码）
def read_llm_jobs():
    llm_jobs = []
    try:
        with open('e:/可视化/实验/data/大模型岗位信息.csv', 'r', encoding='gbk') as f:
            reader = csv.DictReader(f)
            for row in reader:
                llm_jobs.append(row)
        print(f"大模型岗位信息.csv 读取成功，共 {len(llm_jobs)} 条记录")
        return llm_jobs
    except Exception as e:
        print(f"读取大模型岗位信息.csv 失败: {e}")
        return []

# 读取拉勾招聘文件（使用utf-8编码，只读取前10000行）
def read_lagou_jobs():
    lagou_jobs = []
    try:
        with open('e:/可视化/实验/data/拉勾招聘.csv', 'r', encoding='utf-8') as f:
            reader = csv.DictReader(f)
            for i, row in enumerate(reader):
                if i < 10000:  # 只读取前10000行
                    lagou_jobs.append(row)
                else:
                    break
        print(f"拉勾招聘.csv 读取成功，共 {len(lagou_jobs)} 条记录（仅读取前10000行）")
        return lagou_jobs
    except Exception as e:
        print(f"读取拉勾招聘.csv 失败: {e}")
        return []

# 提取岗位职责
def extract_responsibilities(position_detail):
    if not position_detail:
        return []
    
    # 清理HTML标签
    clean_text = re.sub(r'<[^>]+>', '', str(position_detail))
    
    # 提取岗位职责部分
    if '岗位职责' in clean_text or '职位职责' in clean_text:
        # 分割出岗位职责部分
        if '岗位职责' in clean_text:
            duties_part = clean_text.split('岗位职责')[1]
        else:
            duties_part = clean_text.split('职位职责')[1]
        
        # 移除任职要求部分
        if '任职要求' in duties_part:
            duties_part = duties_part.split('任职要求')[0]
        if '岗位要求' in duties_part:
            duties_part = duties_part.split('岗位要求')[0]
        if '任职条件' in duties_part:
            duties_part = duties_part.split('任职条件')[0]
        
        # 提取具体职责条目
        duties = []
        # 匹配数字开头的条目
        matches = re.findall(r'\d+\、?\s*(.*?)[\n\r]', duties_part)
        if matches:
            duties.extend(matches)
        else:
            # 匹配中文数字开头的条目
            matches = re.findall(r'[一二三四五六七八九十]+\、?\s*(.*?)[\n\r]', duties_part)
            duties.extend(matches)
        
        return [d.strip() for d in duties if d.strip()]
    
    return []

# 提取岗位优势
def extract_advantages(position_advantage):
    if not position_advantage:
        return []
    
    # 分割优势
    advantages = str(position_advantage).split('，')
    return [a.strip() for a in advantages if a.strip()]

# 分析行业分类
def analyze_industries(lagou_jobs, llm_jobs):
    print("\n=== 行业分类分析 ===")
    
    # 分析拉勾招聘的行业
    lagou_industries = []
    for job in lagou_jobs:
        if 'industryField' in job:
            lagou_industries.append(job['industryField'])
    
    if lagou_industries:
        industry_counter = Counter(lagou_industries)
        print("\n拉勾招聘主要行业分布：")
        for industry, count in industry_counter.most_common(20):
            print(f"{industry}: {count}")
    
    # 分析大模型岗位的行业
    llm_industries = []
    for job in llm_jobs:
        if '企业行业' in job:
            llm_industries.append(job['企业行业'])
    
    if llm_industries:
        llm_industry_counter = Counter(llm_industries)
        print("\n大模型岗位主要行业分布：")
        for industry, count in llm_industry_counter.most_common(20):
            print(f"{industry}: {count}")

# 分析典型岗位类型
def analyze_typical_positions(lagou_jobs, llm_jobs):
    print("\n=== 典型岗位类型分析 ===")
    
    # 分析拉勾招聘的岗位类型
    lagou_positions = []
    for job in lagou_jobs:
        if 'positionName' in job:
            lagou_positions.append(job['positionName'])
    
    if lagou_positions:
        position_counter = Counter(lagou_positions)
        print("\n拉勾招聘热门岗位：")
        for position, count in position_counter.most_common(20):
            print(f"{position}: {count}")
    
    # 分析大模型岗位的类型
    llm_positions = []
    for job in llm_jobs:
        if '岗位名称' in job:
            llm_positions.append(job['岗位名称'])
    
    if llm_positions:
        llm_position_counter = Counter(llm_positions)
        print("\n大模型热门岗位：")
        for position, count in llm_position_counter.most_common(20):
            print(f"{position}: {count}")

# 分析各行业典型岗位优势和核心职责
def analyze_job_characteristics(lagou_jobs):
    print("\n=== 各行业典型岗位优势和核心职责分析 ===")
    
    # 按行业分组
    industry_jobs = defaultdict(list)
    for job in lagou_jobs:
        if 'industryField' in job:
            industry = job['industryField']
            industry_jobs[industry].append(job)
    
    # 分析每个行业
    results = {}
    
    for industry, jobs in industry_jobs.items():
        if len(jobs) < 10:  # 只分析样本量较大的行业
            continue
        
        print(f"\n--- 行业：{industry} ---")
        print(f"岗位数量：{len(jobs)}")
        
        # 提取所有职责
        all_responsibilities = []
        for job in jobs:
            if 'positionDetail' in job:
                responsibilities = extract_responsibilities(job['positionDetail'])
                all_responsibilities.extend(responsibilities)
        
        # 提取所有优势
        all_advantages = []
        for job in jobs:
            if 'positionAdvantage' in job:
                advantages = extract_advantages(job['positionAdvantage'])
                all_advantages.extend(advantages)
        
        # 统计职责出现频率
        responsibility_counter = Counter(all_responsibilities)
        print("\n核心岗位职责（前10）：")
        top_responsibilities = responsibility_counter.most_common(10)
        for duty, count in top_responsibilities:
            print(f"{duty}: {count}次")
        
        # 统计优势出现频率
        advantage_counter = Counter(all_advantages)
        print("\n典型岗位优势（前10）：")
        top_advantages = advantage_counter.most_common(10)
        for advantage, count in top_advantages:
            print(f"{advantage}: {count}次")
        
        # 保存结果
        results[industry] = {
            'responsibilities': dict(top_responsibilities),
            'advantages': dict(top_advantages),
            'position_count': len(jobs)
        }
    
    return results

# 主函数
def main():
    # 读取数据
    llm_jobs = read_llm_jobs()
    lagou_jobs = read_lagou_jobs()
    
    # 分析数据
    analyze_industries(lagou_jobs, llm_jobs)
    analyze_typical_positions(lagou_jobs, llm_jobs)
    results = analyze_job_characteristics(lagou_jobs)
    
    # 分析大模型岗位的特点
    if llm_jobs:
        print("\n=== 大模型相关岗位分析 ===")
        print(f"大模型岗位数量：{len(llm_jobs)}")
        
        # 分析大模型岗位的薪资分布
        salaries = []
        for job in llm_jobs:
            if '岗位薪资' in job:
                salaries.append(job['岗位薪资'])
        
        if salaries:
            salary_counter = Counter(salaries)
            print("\n大模型岗位薪资分布：")
            for salary, count in salary_counter.most_common(15):
                print(f"{salary}: {count}")
        
        # 分析大模型岗位的企业规模
        company_sizes = []
        for job in llm_jobs:
            if '企业规模' in job:
                company_sizes.append(job['企业规模'])
        
        if company_sizes:
            size_counter = Counter(company_sizes)
            print("\n大模型岗位企业规模分布：")
            for size, count in size_counter.most_common():
                print(f"{size}: {count}")

if __name__ == "__main__":
    main()
