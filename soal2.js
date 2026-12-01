// 1. Class TemperatureSensor
class TemperatureSensor {
    constructor(id) {
        this.id = id;
        this.type = "Temperature";
        this.unit = "C";
        this.threshold = 50;
    }

    isDanger(value) {
        return value > this.threshold;
    }
}

// 2. Class SmokeSensor
class SmokeSensor {
    constructor(id) {
        this.id = id;
        this.type = "Smoke";
        this.unit = "ppm";
        this.threshold = 300;
    }

    isDanger(value) {
        return value > this.threshold;
    }
}

// 3. Class SensorFactory
class SensorFactory {
    static createSensor(type, id) {
        switch (type.toLowerCase()) {
            case "temperature":
                return new TemperatureSensor(id);

            case "smoke":
                return new SmokeSensor(id);

            default:
                throw new Error("Unknown sensor type!");
        }
    }
}

// 4. Class SensorHub
class SensorHub {
    constructor() {
        this.observers = [];
    }

    subscribe(observer) {
        this.observers.push(observer);
    }

    unsubscribe(observer) {
        this.observers = this.observers.filter(
            item => item !== observer
        );
    }

    receiveReading(sensor, value) {
        const danger = sensor.isDanger(value);

        const status = danger ? "DANGER" : "normal";

        console.log(
            `Reading ${sensor.id}: ${value}${sensor.unit} -> ${status}`
        );

        if (danger) {
            this.observers.forEach(observer => {
                observer.update(sensor, value);
            });
        }
    }
}

// 5. Class FireAlarm
class FireAlarm {
    constructor() {
        this.totalAlarm = 0;
    }

    update(sensor, value) {
        this.totalAlarm++;

        console.log(
            `ALARM! ${sensor.type} sensor ${sensor.id} = ${value}${sensor.unit}`
        );
    }

    summary() {
        console.log(`Total alarm: ${this.totalAlarm}`);
    }
}

// 6. Class MaintenanceApp
class MaintenanceApp {
    constructor() {
        this.totalTicket = 0;
    }

    update(sensor, value) {
        this.totalTicket++;

        console.log(
            `[Maintenance] Ticket #${this.totalTicket} for ${sensor.id}`
        );
    }

    summary() {
        console.log(
            `Total tiket maintenance: ${this.totalTicket}`
        );
    }
}

const hub = new SensorHub();
const alarm = new FireAlarm();
const maint = new MaintenanceApp();

hub.subscribe(alarm);
hub.subscribe(maint);

const t1 = SensorFactory.createSensor("temperature", "T-01");
const s1 = SensorFactory.createSensor("smoke", "S-01");

hub.receiveReading(t1, 35);
hub.receiveReading(t1, 62);
hub.receiveReading(s1, 250);
hub.receiveReading(s1, 420);

hub.unsubscribe(maint);
hub.receiveReading(t1, 75);

maint.summary();
alarm.summary();


try {
    SensorFactory.createSensor("gas", "G-01");
} catch (error) {
    console.log("Error: " + error.message);
}