import csv
import os

DATA_DIR = r'e:\可视化\实验\data'
file_path = os.path.join(DATA_DIR, '大模型岗位信息.csv')

print('尝试读取文件:', file_path)

# 尝试使用csv模块以不同编码读取文件
try:
    with open(file_path, 'r', encoding='utf-8-sig') as f:
        reader = csv.reader(f)
        rows = list(reader)
        print(f'使用utf-8-sig编码成功读取文件')
        print(f'总行数: {len(rows)}')
        print(f'列名: {rows[0]}')
        print('前5行数据:')
        for row in rows[:5]:
            print(row)
except Exception as e:
    print(f'使用utf-8-sig编码失败: {e}')

try:
    with open(file_path, 'r', encoding='gbk') as f:
        reader = csv.reader(f)
        rows = list(reader)
        print(f'\n使用gbk编码成功读取文件')
        print(f'总行数: {len(rows)}')
        print(f'列名: {rows[0]}')
        print('前5行数据:')
        for row in rows[:5]:
            print(row)
except Exception as e:
    print(f'\n使用gbk编码失败: {e}')

try:
    # 以二进制模式读取文件
    with open(file_path, 'rb') as f:
        content = f.read().decode('utf-8-sig', errors='ignore')
        rows = content.split('\n')
        print(f'\n以二进制模式读取文件成功')
        print(f'总行数: {len(rows)}')
        print('前5行数据:')
        for row in rows[:5]:
            print(row.split(','))
except Exception as e:
    print(f'\n以二进制模式读取文件失败: {e}')