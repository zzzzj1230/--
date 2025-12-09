import json
import os

# 检查生成的JSON文件的数据量
def check_json_file_counts():
    bank_data_dir = r'e:\可视化\实验\bank\data'
    
    print("检查生成的JSON文件数据量：")
    print("=" * 50)
    print(f"数据目录：{bank_data_dir}")
    print(f"目录存在：{os.path.exists(bank_data_dir)}")
    
    ai_jobs_count = 0
    lagou_jobs_count = 0
    statistics_count = 0
    
    # 列出目录中的文件
    print(f"\n目录中的文件：")
    for file in os.listdir(bank_data_dir):
        print(f"  - {file}")
    
    # 检查ai_jobs.json
    ai_jobs_path = os.path.join(bank_data_dir, 'ai_jobs.json')
    print(f"\n检查ai_jobs.json：")
    print(f"文件路径：{ai_jobs_path}")
    print(f"文件存在：{os.path.exists(ai_jobs_path)}")
    if os.path.exists(ai_jobs_path):
        try:
            print(f"文件大小：{os.path.getsize(ai_jobs_path)} 字节")
            with open(ai_jobs_path, 'r', encoding='utf-8') as f:
                content = f.read()
                print(f"文件内容长度：{len(content)} 字符")
                print(f"文件开头：{content[:100]}...")
                ai_jobs = json.loads(content)
                ai_jobs_count = len(ai_jobs)
                print(f"大模型岗位数据：{ai_jobs_count} 条")
        except Exception as e:
            print(f"读取ai_jobs.json失败：{e}")
    
    # 检查lagou_jobs.json
    lagou_jobs_path = os.path.join(bank_data_dir, 'lagou_jobs.json')
    print(f"\n检查lagou_jobs.json：")
    print(f"文件路径：{lagou_jobs_path}")
    print(f"文件存在：{os.path.exists(lagou_jobs_path)}")
    if os.path.exists(lagou_jobs_path):
        try:
            print(f"文件大小：{os.path.getsize(lagou_jobs_path)} 字节")
            with open(lagou_jobs_path, 'r', encoding='utf-8') as f:
                content = f.read()
                print(f"文件内容长度：{len(content)} 字符")
                lagou_jobs = json.loads(content)
                lagou_jobs_count = len(lagou_jobs)
                print(f"IT类岗位数据：{lagou_jobs_count} 条")
        except Exception as e:
            print(f"读取lagou_jobs.json失败：{e}")
    
    # 计算总数
    total = ai_jobs_count + lagou_jobs_count
    print(f"\n总数据量：{total} 条")
    return total

# 主函数
if __name__ == "__main__":
    check_json_file_counts()
