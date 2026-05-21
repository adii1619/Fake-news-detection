import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import Pipeline
import joblib

data = pd.read_csv(
    "training.1600000.processed.noemoticon.csv",
    encoding='latin-1',
    header=None
)

# Keep only sentiment and text columns
data = data[[0,5]]

# Rename columns
data.columns=['sentiment','text']

# Convert labels:
# 0 -> Negative
# 4 -> Positive
data['sentiment'] = data['sentiment'].replace({
    0:'Negative',
    4:'Positive'
})

X = data['text']
y = data['sentiment']

model = Pipeline([
   ('tfidf', TfidfVectorizer(
    stop_words='english',
    ngram_range=(1,2),
    max_features=5000
)),
    ('classifier',MultinomialNB())
])

model.fit(X,y)

joblib.dump(model,"model.pkl")

print("Model saved successfully")