import pandas as pd
import re
import json
from collections import defaultdict, Counter

# 读取大模型岗位信息文件（使用gbk编码）
try:
    df_llm = pd.read_csv('e:/可视化/实验/data/大模型岗位信息.csv', encoding='gbk')
    print(f"大模型岗位信息.csv 读取成功，共 {len(df_llm)} 条记录")
except Exception as e:
    print(f"读取大模型岗位信息.csv 失败: {e}")
    df_llm = pd.DataFrame()

# 读取拉勾招聘文件（使用utf-8编码，由于文件较大，先读取部分数据进行分析）
try:
    # 只读取前10000行进行分析
    df_lagou = pd.read_csv('e:/可视化/实验/data/拉勾招聘.csv', nrows=10000, encoding='utf-8')
    print(f"拉勾招聘.csv 读取成功，共 {len(df_lagou)} 条记录（仅读取前10000行）")
except Exception as e:
    print(f"读取拉勾招聘.csv 失败: {e}")
    df_lagou = pd.DataFrame()

# 分析行业分类
def analyze_industries():
    print("\n=== 行业分类分析 ===")
    
    # 分析拉勾招聘的行业
    if 'industryField' in df_lagou.columns:
        industry_counts = df_lagou['industryField'].value_counts()
        print("\n拉勾招聘主要行业分布：")
        print(industry_counts.head(20))
    
    # 分析大模型岗位的行业
    if '企业行业' in df_llm.columns:
        llm_industry_counts = df_llm['企业行业'].value_counts()
        print("\n大模型岗位主要行业分布：")
        print(llm_industry_counts.head(20))

# 提取岗位职责
def extract_responsibilities(position_detail):
    if pd.isna(position_detail):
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
    if pd.isna(position_advantage):
        return []
    
    # 分割优势
    advantages = str(position_advantage).split('，')
    return [a.strip() for a in advantages if a.strip()]

# 分析各行业典型岗位优势和核心职责
def analyze_job_characteristics():
    print("\n=== 各行业典型岗位优势和核心职责分析 ===")
    
    if 'industryField' not in df_lagou.columns or 'positionDetail' not in df_lagou.columns or 'positionAdvantage' not in df_lagou.columns:
        print("拉勾招聘数据缺少必要字段，无法进行分析")
        return
    
    # 按行业分组
    industry_groups = df_lagou.groupby('industryField')
    
    # 分析每个行业
    results = {}
    
    for industry, group in industry_groups:
        if len(group) < 10:  # 只分析样本量较大的行业
            continue
        
        print(f"\n--- 行业：{industry} ---")
        print(f"岗位数量：{len(group)}")
        
        # 提取所有职责
        all_responsibilities = []
        for _, row in group.iterrows():
            responsibilities = extract_responsibilities(row['positionDetail'])
            all_responsibilities.extend(responsibilities)
        
        # 提取所有优势
        all_advantages = []
        for _, row in group.iterrows():
            advantages = extract_advantages(row['positionAdvantage'])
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
            'position_count': len(group)
        }
    
    # 保存分析结果到JSON文件
    with open('job_analysis_results.json', 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=2)
    
    print("\n分析结果已保存到 job_analysis_results.json 文件")
    
    # 分析大模型岗位的特点
    if not df_llm.empty:
        print("\n=== 大模型相关岗位分析 ===")
        print(f"大模型岗位数量：{len(df_llm)}")
        
        # 分析大模型岗位的薪资分布
        if '岗位薪资' in df_llm.columns:
            print("\n大模型岗位薪资分布：")
            salary_counts = df_llm['岗位薪资'].value_counts().head(15)
            print(salary_counts)
        
        # 分析大模型岗位的企业规模
        if '企业规模' in df_llm.columns:
            print("\n大模型岗位企业规模分布：")
            size_counts = df_llm['企业规模'].value_counts()
            print(size_counts)
        
        # 分析大模型岗位的融资状况
        if '融资状况' in df_llm.columns:
            print("\n大模型岗位企业融资状况分布：")
            finance_counts = df_llm['融资状况'].value_counts()
            print(finance_counts)

# 分析典型岗位类型
def analyze_typical_positions():
    print("\n=== 典型岗位类型分析 ===")
    
    # 分析拉勾招聘的岗位类型
    if 'positionName' in df_lagou.columns:
        position_counts = df_lagou['positionName'].value_counts().head(20)
        print("\n拉勾招聘热门岗位：")
        print(position_counts)
    
    # 分析大模型岗位的类型
    if '岗位名称' in df_llm.columns:
        llm_position_counts = df_llm['岗位名称'].value_counts().head(20)
        print("\n大模型热门岗位：")
        print(llm_position_counts)

# 运行分析
if __name__ == "__main__":
    analyze_industries()
    analyze_typical_positions()
    analyze_job_characteristics()
