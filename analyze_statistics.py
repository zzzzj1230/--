import json
import os

# 读取统计数据
file_path = os.path.join('bank', 'data', 'statistics.json')
with open(file_path, 'r', encoding='utf-8') as f:
    stats_data = json.load(f)

# 分析城市统计数据
print("城市统计数据：")
city_stats = stats_data['city_stats']
sorted_cities = sorted(city_stats.items(), key=lambda x: x[1]['count'], reverse=True)[:10]
for city, data in sorted_cities:
    print(f"{city}: {data['count']} 个岗位，平均薪资：{int(data['avg_salary'])} 元")

# 分析行业统计数据
print("\n行业统计数据：")
industry_stats = stats_data['industry_stats']
sorted_industries = sorted(industry_stats.items(), key=lambda x: x[1]['count'], reverse=True)[:10]
for industry, data in sorted_industries:
    print(f"{industry}: {data['count']} 个岗位，平均薪资：{int(data['avg_salary'])} 元")

# 分析岗位类型统计数据
print("\n岗位类型统计数据：")
job_type_stats = stats_data['job_type_stats']
sorted_job_types = sorted(job_type_stats.items(), key=lambda x: x[1]['count'], reverse=True)[:10]
for job_type, data in sorted_job_types:
    print(f"{job_type}: {data['count']} 个岗位，平均薪资：{int(data['avg_salary'])} 元")

# 分析经验统计数据
print("\n经验要求统计数据：")
experience_stats = stats_data['experience_stats']
for exp, data in experience_stats.items():
    print(f"{exp}: {data['count']} 个岗位，平均薪资：{int(data['avg_salary'])} 元")

# 分析学历统计数据
print("\n学历要求统计数据：")
education_stats = stats_data['education_stats']
for edu, data in education_stats.items():
    print(f"{edu}: {data['count']} 个岗位，平均薪资：{int(data['avg_salary'])} 元")
