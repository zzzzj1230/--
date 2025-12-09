import pandas as pd
import os

# 检查大模型岗位数据的结构
file_path = r'e:\可视化\实验\data\大模型岗位信息.csv'

print(f"尝试读取大模型岗位信息.csv文件: {file_path}")

# 尝试不同的编码
encodings = ['utf-8-sig', 'utf-8', 'gbk', 'gb2312']

for encoding in encodings:
    try:
        df = pd.read_csv(file_path, encoding=encoding)
        print(f"使用编码 {encoding} 成功读取")
        print(f"数据量: {len(df)} 行")
        print(f"列名: {list(df.columns)}")
        print("\n前5行数据:")
        print(df.head())
        break
    except Exception as e:
        print(f"使用编码 {encoding} 失败: {e}")
