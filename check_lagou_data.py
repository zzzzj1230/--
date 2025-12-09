import csv
import os

# 检查拉勾招聘.csv文件的实际数据结构
file_path = r'e:\可视化\实验\data\拉勾招聘.csv'

with open(file_path, 'r', encoding='utf-8-sig') as f:
    reader = csv.reader(f)
    # 获取表头
    header = next(reader)
    print("表头:")
    for i, col in enumerate(header):
        print(f"  {i}: {col}")
    
    # 获取firstType和secondType的索引
    first_type_index = -1
    second_type_index = -1
    for i, col in enumerate(header):
        if col == 'firstType':
            first_type_index = i
        if col == 'secondType':
            second_type_index = i
    
    print(f"\nfirstType列索引: {first_type_index}")
    print(f"secondType列索引: {second_type_index}")
    
    # 读取前20行数据，查看firstType和secondType的实际值
    print("\n前20行数据的firstType和secondType值:")
    first_type_values = []
    second_type_values = []
    
    for i, row in enumerate(reader):
        if i >= 20:
            break
        
        first_type = row[first_type_index] if first_type_index != -1 and len(row) > first_type_index else 'N/A'
        second_type = row[second_type_index] if second_type_index != -1 and len(row) > second_type_index else 'N/A'
        
        first_type_values.append(first_type)
        second_type_values.append(second_type)
        
        print(f"  行{i+1}: firstType='{first_type}', secondType='{second_type}'")
    
    # 输出firstType的唯一值
    print(f"\nfirstType的唯一值:")
    for val in sorted(list(set(first_type_values))):
        print(f"  {val}")
    
    # 输出secondType的前10个唯一值
    print(f"\nsecondType的前10个唯一值:")
    for val in sorted(list(set(second_type_values)))[:10]:
        print(f"  {val}")
