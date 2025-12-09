import json
import os
from collections import Counter

# 行业关键词映射表（更全面的关键词匹配）
industry_keywords = {
    # 互联网相关
    '互联网': ['互联网', '移动互联网', 'web', 'internet', 'online'],
    
    # 科技相关
    '科技': ['科技', '技术', 'ai', '人工智能', '大数据', '数据', '云计算', '云服务', 
             '网络安全', '信息安全', '区块链', '元宇宙', '虚拟现实', 'ar', 'vr', 'iot', '物联网'],
    
    # 金融相关
    '金融': ['金融', '银行', '证券', '保险', '投资', '基金', '信托', '资产', 'fintech'],
    
    # 教育相关
    '教育': ['教育', '培训', '学习', '在线教育', 'edu', 'learning'],
    
    # 医疗相关
    '医疗': ['医疗', '健康', '医药', '医院', '生物', '制药', '医疗器械', 'healthcare'],
    
    # 制造相关
    '制造': ['制造', '工业', '工厂', '生产', '机械', '电子', '汽车', '航空', '航天', '新能源'],
    
    # 咨询相关
    '咨询': ['咨询', '顾问', '企业服务', '人力资源', '管理', 'consulting'],
    
    # 零售相关
    '零售': ['零售', '电商', '电子商务', '贸易', 'shop', 'retail', 'ecommerce'],
    
    # 物流相关
    '物流': ['物流', '运输', '快递', '配送', 'logistics', 'shipping'],
    
    # 房地产相关
    '房地产': ['房地产', '建筑', '物业', '房产', 'real estate', 'construction'],
    
    # 媒体相关
    '媒体': ['媒体', '广告', '营销', '宣传', 'media', 'advertising', 'marketing'],
    
    # 娱乐相关
    '娱乐': ['娱乐', '游戏', '体育', '影视', '音乐', 'entertainment', 'game', 'sport'],
    
    # 旅游相关
    '旅游': ['旅游', '出行', '酒店', '住宿', 'travel', 'hotel', 'tourism'],
    
    # 餐饮相关
    '餐饮': ['餐饮', '食品', '饮料', '饭店', 'restaurant', 'food', 'beverage'],
    
    # 能源相关
    '能源': ['能源', '电力', '石油', '天然气', 'energy', 'power'],
    
    # 环保相关
    '环保': ['环保', '环境', '绿色', 'sustainability', 'environmental'],
    
    # 农业相关
    '农业': ['农业', '农村', '种植', '养殖', 'agriculture', 'farming'],
    
    # 法律相关
    '法律': ['法律', '律师', '法务', 'law', 'legal'],
    
    # 政府相关
    '政府': ['政府', '政务', 'public sector', 'government']
}

def map_industry(industry_name):
    """根据关键词映射行业"""
    if not industry_name:
        return '其他'
    
    # 转换为小写进行匹配
    industry_lower = industry_name.lower()
    
    # 检查每个行业的关键词
    for category, keywords in industry_keywords.items():
        for keyword in keywords:
            if keyword.lower() in industry_lower:
                return category
    
    # 如果包含多个行业，选择第一个匹配的
    if '|' in industry_name or '/' in industry_name or '、' in industry_name:
        separators = ['|', '/', '、', '，', ',']
        for sep in separators:
            if sep in industry_name:
                parts = industry_name.split(sep)
                for part in parts:
                    mapped = map_industry(part.strip())
                    if mapped != '其他':
                        return mapped
    
    return '其他'

def analyze_industries():
    # 读取数据文件
    data_files = [
        'bank/data/ai_jobs.json',
        'bank/data/lagou_jobs.json'
    ]
    
    all_industries = []
    
    for file_path in data_files:
        full_path = os.path.join('e:/可视化/实验', file_path)
        if os.path.exists(full_path):
            print(f"正在读取文件: {file_path}")
            with open(full_path, 'r', encoding='utf-8') as f:
                try:
                    data = json.load(f)
                    # 提取行业数据
                    for job in data:
                        if 'industry' in job and job['industry']:
                            all_industries.append(job['industry'])
                except json.JSONDecodeError as e:
                    print(f"文件解析错误: {e}")
    
    print(f"总共有 {len(all_industries)} 个职位的行业数据")
    
    # 统计原始行业分布
    original_counter = Counter(all_industries)
    print(f"\n原始行业数量: {len(original_counter)}")
    print("原始行业分布（前20个）:")
    for industry, count in original_counter.most_common(20):
        print(f"{industry}: {count}")
    
    # 整合行业
    mapped_industries = []
    mapping_details = {}
    
    for industry in all_industries:
        mapped = map_industry(industry)
        mapped_industries.append(mapped)
        
        # 记录映射详情
        if industry not in mapping_details:
            mapping_details[industry] = mapped
    
    # 统计整合后的行业分布
    mapped_counter = Counter(mapped_industries)
    print(f"\n整合后的行业分布:")
    for industry, count in mapped_counter.most_common():
        print(f"{industry}: {count}")
    
    # 保存整合后的行业列表和映射详情
    unique_mapped_industries = sorted(mapped_counter.keys())
    with open('e:/可视化/实验/industry_mapping.json', 'w', encoding='utf-8') as f:
        json.dump({
            'mapped_industries': unique_mapped_industries,
            'industry_keywords': industry_keywords,
            'mapping_details': mapping_details
        }, f, ensure_ascii=False, indent=2)
    
    print(f"\n已保存整合后的行业列表到 industry_mapping.json")
    print(f"整合后的行业数量: {len(unique_mapped_industries)}")
    
    return unique_mapped_industries

if __name__ == "__main__":
    analyze_industries()