import csv
import os

DATA_DIR = 'e:\可视化\实验\data'
file_path = os.path.join(DATA_DIR, '拉勾招聘.csv')

print(f'测试拉勾招聘.csv文件：{file_path}')
print(f'文件大小：{os.path.getsize(file_path)} 字节')

# 尝试以不同的方式读取文件
try:
    with open(file_path, 'rb') as f:
        content = f.read()
        print(f'\n前500个字节的内容（16进制）：')
        print(content[:500].hex())
        print(f'\n前1000个字符的内容（utf-8-sig）：')
        print(content[:1000].decode('utf-8-sig', errors='ignore'))
        
        # 尝试用不同的编码查看
        print(f'\n前1000个字符的内容（gbk）：')
        print(content[:1000].decode('gbk', errors='ignore'))
        
        # 查看文件的分隔符和格式
        print(f'\n文件开头的完整行：')
        lines = content.decode('utf-8-sig', errors='ignore').split('\n')
        for i, line in enumerate(lines[:5]):
            print(f'行 {i}: {line}')
        print(f'行 {i} 分割后: {line.split(",")}')
        print()
except Exception as e:
    print(f'读取文件时出错：{e}')

# 尝试使用csv模块
print('\n' + '='*50)
print('尝试使用csv模块：')
try:
    with open(file_path, 'r', encoding='utf-8-sig') as f:
        reader = csv.reader(f, delimiter=',', quotechar='"')
        rows = list(reader)
        print(f'总行数：{len(rows)}')
        print(f'表头：{rows[0]}')
        print(f'前3行数据：')
        for i, row in enumerate(rows[1:4]):
            print(f'行 {i}: {row}')
except Exception as e:
    print(f'csv模块读取失败：{e}')

# 尝试使用pandas
print('\n' + '='*50)
print('尝试使用pandas：')
try:
    import pandas as pd
    df = pd.read_csv(file_path, encoding='utf-8-sig', nrows=10)
    print(f'数据帧形状：{df.shape}')
    print(f'列名：{list(df.columns)}')
    print(f'数据：')
    print(df)
except Exception as e:
    print(f'pandas读取失败：{e}')
