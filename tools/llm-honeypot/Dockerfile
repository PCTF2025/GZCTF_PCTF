# 复用已分发到节点的采集器镜像作为底子（含 python3.13），不额外拉取
FROM gzctf-traffic-collector:fix3
COPY honeypot.py /opt/honeypot.py
ENV PYTHONUNBUFFERED=1
EXPOSE 18080
ENTRYPOINT ["python3", "/opt/honeypot.py"]
