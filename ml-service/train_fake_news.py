import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
import joblib

fake = pd.read_csv("Fake.csv")
true = pd.read_csv("True.csv")

fake["label"] = "Fake"
true["label"] = "Real"

data = pd.concat([fake, true])

X = data["text"]
y = data["label"]

model = Pipeline([
    ('tfidf', TfidfVectorizer(
        stop_words='english',
        max_features=10000
    )),
    ('classifier', MultinomialNB())
])

model.fit(X, y)

joblib.dump(model, "fake_news_model.pkl")

print("Fake news model saved successfully")