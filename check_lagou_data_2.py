import csv
import os

# 检查拉勾招聘.csv文件的bigcategory和category列
file_path = r'e:\可视化\实验\data\拉勾招聘.csv'

with open(file_path, 'r', encoding='utf-8-sig') as f:
    reader = csv.reader(f)
    # 获取表头
    header = next(reader)
    
    # 获取bigcategory和category的索引
    bigcategory_index = -1
    category_index = -1
    position_name_index = -1
    
    for i, col in enumerate(header):
        if col == 'bigcategory':
            bigcategory_index = i
        if col == 'category':
            category_index = i
        if col == 'positionName':
            position_name_index = i
    
    print(f"bigcategory列索引: {bigcategory_index}")
    print(f"category列索引: {category_index}")
    print(f"positionName列索引: {position_name_index}")
    
    # 收集bigcategory和category的所有唯一值
    bigcategory_values = set()
    category_values = set()
    
    # 读取前500行数据，收集唯一值
    for i, row in enumerate(reader):
        if i >= 500:
            break
        
        if bigcategory_index != -1 and len(row) > bigcategory_index:
            bigcategory_values.add(row[bigcategory_index])
        if category_index != -1 and len(row) > category_index:
            category_values.add(row[category_index])
    
    # 输出bigcategory的所有唯一值
    print(f"\nbigcategory的所有唯一值 ({len(bigcategory_values)}个):")
    for val in sorted(list(bigcategory_values)):
        print(f"  {val}")
    
    # 输出category的所有唯一值
    print(f"\ncategory的所有唯一值 ({len(category_values)}个):")
    for val in sorted(list(category_values)):
        print(f"  {val}")
    
    # 重新打开文件，统计IT相关的bigcategory和category的数量
    f.seek(0)
    next(reader)  # 跳过表头
    
    it_related_positions = 0
    total_positions = 0
    
    # 定义IT相关的关键词
    it_keywords = ['技术', '开发', '编程', '软件', '工程师', '算法', '大数据', '人工智能', '前端', '后端', '测试', '运维', '架构', '数据库', '网络', '安全', '云计算', 'AI', 'Python', 'Java', 'C++', '前端', '后端', '全栈']
    
    for row in reader:
        total_positions += 1
        
        # 检查bigcategory
        is_it_related = False
        
        if bigcategory_index != -1 and len(row) > bigcategory_index:
            bigcategory = row[bigcategory_index]
            if bigcategory in ['技术', '互联网/游戏/软件', '金融/银行/保险/证券/投资', '电商/零售']:
                is_it_related = True
        
        # 检查category
        if not is_it_related and category_index != -1 and len(row) > category_index:
            category = row[category_index]
            for keyword in it_keywords:
                if keyword in category:
                    is_it_related = True
                    break
        
        # 检查positionName
        if not is_it_related and position_name_index != -1 and len(row) > position_name_index:
            position_name = row[position_name_index]
            for keyword in it_keywords:
                if keyword in position_name:
                    is_it_related = True
                    break
        
        if is_it_related:
            it_related_positions += 1
    
    print(f"\n总行数: {total_positions}")
    print(f"IT相关岗位数: {it_related_positions}")
    print(f"IT岗位占比: {it_related_positions/total_positions:.2%}")
