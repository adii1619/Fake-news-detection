from flask import Flask,request,jsonify  # type: ignore[import]
import joblib

app=Flask(__name__)

model=joblib.load("model.pkl")
fake_news_model = joblib.load("fake_news_model.pkl")

@app.route('/predict',methods=['POST'])
def predict():

    text=request.json["text"]

    prediction=model.predict([text])[0]

    probability=model.predict_proba([text])

    confidence=round(
        max(probability[0])*100,
        2
    )

    return jsonify({
        "sentiment":prediction,
        "confidence":confidence
    })
@app.route('/fake-news', methods=['POST'])
def fake_news():

    text = request.json["text"]

    prediction = fake_news_model.predict([text])[0]

    probability = fake_news_model.predict_proba([text])

    confidence = round(
        max(probability[0]) * 100,
        2
    )

    return jsonify({
        "news_type": prediction,
        "confidence": confidence
    })

if __name__=="__main__":
    app.run(debug=True)