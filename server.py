from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    message = data.get("message", "").lower()

    # Jawaban khusus untuk pertanyaan nama
    if "nama" in message and "siapa" in message:
        reply = "Nama saya Jenviel"
    else:
        reply = "Maaf, saya belum bisa menjawab itu."

    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(debug=True)
