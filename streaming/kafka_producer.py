import json
import time
import random
from datetime import datetime

class KafkaECommerceProducer:
    """
    Simulated Kafka Producer for Nexus Data Platform.
    Generates 10k messages per batch for real-time sales anomalies and tracking.
    """
    def __init__(self, topic="nexus_ecommerce_stream"):
        self.topic = topic
        print(f"📡 Nexus Kafka Producer initialized. Topic: {self.topic}")

    def generate_payload(self):
        return {
            "event_id": f"evt_{random.randint(1000000, 9999999)}",
            "user_id": f"usr_{random.randint(1, 50000)}",
            "event_type": random.choice(["view_item", "add_to_cart", "purchase"]),
            "platform": random.choice(["ios", "android", "web"]),
            "transaction_amount": round(random.uniform(5.0, 1500.0), 2) if random.random() > 0.5 else 0.0,
            "timestamp": datetime.utcnow().isoformat()
        }

    def start_stream(self, rate_per_second=1000, duration_seconds=60):
        print(f"🚀 Starting Real-Time Ingestion: {rate_per_second} msg/sec for {duration_seconds} sec...")
        for _ in range(duration_seconds):
            batch = [self.generate_payload() for _ in range(rate_per_second)]
            # In production: producer.send(self.topic, value=batch)
            print(f"✅ Published batch of {len(batch)} events to Kafka. [e.g. {batch[0]['event_id']}]")
            time.sleep(1)

if __name__ == "__main__":
    producer = KafkaECommerceProducer()
    # Mocking a short run for portfolio preview
    producer.start_stream(rate_per_second=5000, duration_seconds=5)
    print("🛑 Stream completed cleanly.")
