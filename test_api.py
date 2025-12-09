import requests
import json

def test_api_endpoints():
    base_url = "http://localhost:5000"
    
    print("测试API端点：")
    print("=" * 50)
    
    # 测试获取所有数据
    print("\n1. 测试获取所有数据 /api/data")
    try:
        response = requests.get(f"{base_url}/api/data")
        print(f"状态码：{response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"返回数据结构：{list(data.keys())}")
            if 'ai_jobs' in data:
                print(f"大模型岗位数量：{len(data['ai_jobs'])}")
            if 'lagou_jobs' in data:
                print(f"IT类岗位数量：{len(data['lagou_jobs'])}")
    except Exception as e:
        print(f"错误：{e}")
    
    # 测试获取统计数据
    print("\n2. 测试获取统计数据 /api/statistics")
    try:
        response = requests.get(f"{base_url}/api/statistics")
        print(f"状态码：{response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"统计数据维度：{list(data.keys())}")
    except Exception as e:
        print(f"错误：{e}")
    
    # 测试获取大模型岗位数据
    print("\n3. 测试获取大模型岗位数据 /api/ai_jobs")
    try:
        response = requests.get(f"{base_url}/api/ai_jobs")
        print(f"状态码：{response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"大模型岗位数量：{len(data)}")
            if data:
                print(f"第一条数据：{json.dumps(data[0], ensure_ascii=False, indent=2)[:100]}...")
    except Exception as e:
        print(f"错误：{e}")
    
    # 测试获取IT岗位数据
    print("\n4. 测试获取IT岗位数据 /api/it_jobs")
    try:
        response = requests.get(f"{base_url}/api/it_jobs")
        print(f"状态码：{response.status_code}")
        if response.status_code == 200:
            data = response.json()
            print(f"IT岗位数量：{len(data)}")
            if data:
                print(f"第一条数据：{json.dumps(data[0], ensure_ascii=False, indent=2)[:100]}...")
    except Exception as e:
        print(f"错误：{e}")

if __name__ == "__main__":
    test_api_endpoints()