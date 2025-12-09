import pandas as pd
import os

DATA_DIR = r'e:\可视化\实验\data'
file_path = os.path.join(DATA_DIR, '大模型岗位信息.csv')

print('尝试读取文件:', file_path)

# 尝试不同的编码格式
encodings = ['utf-8', 'gbk', 'gb2312', 'utf-8-sig']

for encoding in encodings:
    try:
        df = pd.read_csv(file_path, encoding=encoding)
        print(f'使用编码 {encoding} 成功读取文件')
        print(f'数据量: {len(df)} 行')
        print(f'列名: {list(df.columns)}')
        print('前5行数据:')
        print(df.head())
        break
    except Exception as e:
        print(f'使用编码 {encoding} 失败: {e}')