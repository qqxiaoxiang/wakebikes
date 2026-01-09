import requests
import re
import sys

# 获取命令行参数中的URL
if len(sys.argv) != 2:
    print("Usage: python get_images.py <alibaba_product_url>")
    sys.exit(1)

url = sys.argv[1]
try:
    # 发送请求获取页面内容
    response = requests.get(url, timeout=30)
    response.raise_for_status()
    
    # 使用正则表达式匹配图片URL
    pattern = r'https://s\.alicdn\.com/@sc04/kf/[^"]*\.(?:jpg|png)'
    images = re.findall(pattern, response.text)
    
    # 去重并获取前6个图片URL
    unique_images = list(set(images))[:6]
    
    # 打印图片URL
    for img in unique_images:
        print(img)
        
except Exception as e:
    print(f"Error: {str(e)}")
    sys.exit(1)