import os
import csv

# 检查文件是否存在
def check_file_exists(file_path):
    if os.path.exists(file_path):
        print(f"文件 {file_path} 存在")
        print(f"文件大小: {os.path.getsize(file_path)} 字节")
        return True
    else:
        print(f"文件 {file_path} 不存在")
        return False

# 查看文件前几行内容
def view_file_header(file_path, encoding='utf-8'):
    try:
        with open(file_path, 'r', encoding=encoding) as f:
            reader = csv.reader(f)
            print(f"\n使用 {encoding} 编码查看 {file_path} 前5行内容：")
            for i, row in enumerate(reader):
                if i < 5:
                    print(f"行 {i+1}: {row}")
                else:
                    break
    except Exception as e:
        print(f"使用 {encoding} 编码读取 {file_path} 失败: {e}")

# 主函数
if __name__ == "__main__":
    # 检查大模型岗位信息文件
    llm_file = 'e:/可视化/实验/data/大模型岗位信息.csv'
    print("=== 检查大模型岗位信息.csv ===")
    if check_file_exists(llm_file):
        view_file_header(llm_file, 'utf-8')
        view_file_header(llm_file, 'gbk')
    
    # 检查拉勾招聘文件
    lagou_file = 'e:/可视化/实验/data/拉勾招聘.csv'
    print("\n=== 检查拉勾招聘.csv ===")
    if check_file_exists(lagou_file):
        view_file_header(lagou_file, 'utf-8')
        view_file_header(lagou_file, 'gbk')
