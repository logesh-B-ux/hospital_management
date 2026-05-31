from flask import Flask , request,jsonify
from flask_mysqldb import MySQL
from flask_cors import CORS

app=Flask(__name__)
app.config['MYSQL_HOST']='localhost'
app.config['MYSQL_USER']='root'
app.config['MYSQL_PASSWORD']='loki007$$'
app.config['MYSQL_DB']='hospitals_db'


MySQL = MySQL(app)
CORS(app)

@app.route('/Addpatients',methods=['POST'])
def Addpatients():
    cursor = MySQL.connection.cursor()
    data=request.get_json()
    name=data['name']
    phone=data['phone']
    age=data['age']
    gender=data['gender']
    disease=data['disease']

    cursor.execute("""
    INSERT INTO patients (name,phone,age,gender,disease)VALUES(%s,%s,%s,%s,%s) """,(name,phone,age,gender,disease))
    MySQL.connection.commit()
    cursor.close()
    return jsonify({"message":"patient added"})

@app.route('/Patients',methods=['GET'])
def getpatients():
    cursor=MySQL.connection.cursor()
    cursor.execute("SELECT*FROM patients")
    rows=cursor.fetchall()
    cursor.close()

    patients=[]
    for r in rows:
        patients.append({
            "id":r[0],
            "name":r[1],
            "phone":r[2],
            "age":r[3],
            "gender":r[4],
            "disease":r[5]
        })
    return jsonify(patients)

@app.route('/search/<phone>',methods=['GET'])
def searchpat(phone):
    cursor=MySQL.connection.cursor()
    cursor.execute("SELECT *FROM patients WHERE phone=%s",(phone,))
    row=cursor.fetchone()
    cursor.close()
    if row:
        return jsonify({
            "id":row[0],
            "name":row[1],
            "phone":row[2],
            "age":row[3],
            "gender":row[4],
            "disease":row[5]
        })
    else:
        return jsonify({"message":"Patient not found"})

@app.route('/delete/<int:id>',methods=['DELETE'])
def deletepat(id):
    cursor=MySQL.connection.cursor()
    cursor.execute("DELETE FROM patients WHERE id=%s",(id,))
    MySQL.connection.commit()
    cursor.close()

    return jsonify({"message":"patient deleted successfully"}) 

@app.route('/add-appointment',methods=['POST'])
def addappoint():
    cursor=MySQL.connection.cursor()
    data=request.get_json()
    name=data['name']
    phone=data['phone']
    doctor=data['doctor']
    appointment_datetime=data['appointment_datetime']

    cursor.execute("""
                       INSERT INTO appointments(name,phone,doctor,appointment_datetime)VALUES(%s,%s,%s,%s)""",(name,phone,doctor,appointment_datetime))
    MySQL.connection.commit()
    cursor.close()
    return jsonify({"message":"appointment added"})

@app.route('/appointments', methods=['GET'])
def get_appointments():
    cursor = MySQL.connection.cursor()
    cursor.execute("SELECT * FROM appointments")
    rows = cursor.fetchall()
    cursor.close()

    result = []
    for row in rows:
        result.append({
            "id": row[0],
            "name": row[1],
            "phone": row[2],
            "doctor": row[3],
            "appointment_datetime": row[4]
        })

    return jsonify(result)

@app.route('/searchphone/<phone>', methods=['GET'])
def search_by_phone(phone):
    cursor = MySQL.connection.cursor()
    cursor.execute("SELECT * FROM appointments WHERE phone=%s", (phone,))
    rows = cursor.fetchall()
    cursor.close()

    result = []
    for row in rows:
        result.append({
            "id": row[0],
            "name": row[1],
            "phone": row[2],
            "doctor": row[3],
            "appointment_datetime": row[4]
        })

    return jsonify(result)

@app.route('/update/<int:id>', methods=['PUT'])
def update_appointment(id):
    data = request.json
    name = data['name']
    phone = data['phone']
    doctor = data['doctor']
    appointment_datetime = data['appointment_datetime']

    appointment_datetime=appointment_datetime.replace("T"," ")+":00"

    cursor = MySQL.connection.cursor()
    cursor.execute("""
        UPDATE appointments 
        SET name=%s, phone=%s, doctor=%s, appointment_datetime=%s
        WHERE id=%s
    """, (name, phone, doctor, appointment_datetime, id))
    MySQL.connection.commit()
    cursor.close()

    return jsonify({"message": "Appointment updated successfully"})

@app.route('/deleteappoint/<int:id>', methods=['DELETE'])
def delete_appointment(id):
    print("delete",id)
    cursor = MySQL.connection.cursor()
    cursor.execute("DELETE FROM appointments WHERE id=%s", (id,))
    MySQL.connection.commit()
    cursor.close()

    return jsonify({"message": "Appointment deleted successfully"})

if __name__=='__main__':
    app.run(debug=True)