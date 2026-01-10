import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import pickle
import os

# Load data
data = pd.read_csv("../data/tickets.csv")

X = data["text"]
y = data["is_repetitive"]

# Text → numbers
vectorizer = TfidfVectorizer(stop_words="english")
X_vec = vectorizer.fit_transform(X)

# Train model
model = LogisticRegression()
model.fit(X_vec, y)

# Save model & vectorizer
os.makedirs("model", exist_ok=True)

with open("model/vectorizer.pkl", "wb") as f:
    pickle.dump(vectorizer, f)

with open("model/classifier.pkl", "wb") as f:
    pickle.dump(model, f)

print("Classifier trained and saved successfully")
