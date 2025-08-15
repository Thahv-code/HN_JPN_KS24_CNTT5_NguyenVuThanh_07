"use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
class Customer {
    id;
    name;
    email;
    phone;
    constructor(id, name, email, phone) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
    }
    getDetails() {
        return `ID: ${this.id}, Name: ${this.name}, Email: ${this.email}, Phone: ${this.phone}`;
    }
}
class Vehicle {
    type;
    rentalPricePerDay;
    static nextId = 1;
    id;
    isAvailable = true;
    constructor(type, rentalPricePerDay) {
        this.type = type;
        this.rentalPricePerDay = rentalPricePerDay;
        this.id = Vehicle.nextId++;
    }
    rent() {
        this.isAvailable = false;
    }
    returnVehicle() {
        this.isAvailable = true;
    }
}
class Car extends Vehicle {
    constructor(rentalPricePerDay) {
        super("Car", rentalPricePerDay);
    }
    calculateRentalCost(days) {
        return this.rentalPricePerDay * days;
    }
    getFeatures() {
        return ["Điều hòa", "GPS dẫn đường"];
    }
    getInsurancePolicy() {
        return "Bảo hiểm toàn diện, miễn thường $500";
    }
}
class Motorcycle extends Vehicle {
    constructor(rentalPricePerDay) {
        super("Motorcycle", rentalPricePerDay);
    }
    calculateRentalCost(days) {
        return this.rentalPricePerDay * days;
    }
    getFeatures() {
        return ["Mũ bảo hiểm đi kèm"];
    }
    getInsurancePolicy() {
        return "Bảo hiểm trách nhiệm dân sự cơ bản";
    }
}
class Truck extends Vehicle {
    constructor(rentalPricePerDay) {
        super("Truck", rentalPricePerDay);
    }
    calculateRentalCost(days) {
        return this.rentalPricePerDay * days;
    }
    getFeatures() {
        return ["Xe tải to"];
    }
    getInsurancePolicy() {
        return "Bất tử";
    }
}
let customers = [];
let vehicles = [];
let contracts = [];
function showMenu() {
    console.log("===============MENU===========");
    console.log("1. Thêm khách hàng mới");
    console.log("2. Thêm phương tiện mới");
    console.log("3. Thuê xe");
    console.log("4. Trả xe");
    console.log("5. Hiển thị danh sách xe còn trống");
    console.log("6. Hiển thị danh sách hợp đồng của một khách hàng");
    console.log("7. Tính và hiển thị tổng doanh thu");
    console.log("8. Đếm số lượng từng loại xe");
    console.log("9. Tìm kiếm và hiển thị thông tin bằng mã định danh");
    console.log("10. Hiển thị tính năng và chính sách bảo hiểm của 1 xe");
    console.log("11. Thoát");
    console.log("===============================");
}
function addCustomer() {
    const id = customers.length + 1;
    const name = prompt("Nhập tên khách hàng: ") || "";
    const email = prompt("Nhập email: ") || "";
    const phone = prompt("Nhập số điện thoại: ") || "";
    customers.push(new Customer(id, name, email, phone));
    console.log("Thêm khách hàng thành công");
}
function addVehicle() {
    const type = prompt("Nhập loại xe (Car/Motorcycle/Truck): ") || "";
    const price = Number(prompt("Nhập giá thuê mỗi ngày: ") || 0);
    if (type.toLowerCase() === "car") {
        vehicles.push(new Car(price));
    }
    else if (type.toLowerCase() === "motorcycle") {
        vehicles.push(new Motorcycle(price));
    }
    else if (type.toLowerCase() === "truck") {
        vehicles.push(new Truck(price));
    }
    else {
        console.log("Loại xe không hợp lệ");
        return;
    }
    console.log("Thêm xe thành công");
}
function rentVehicle() {
    const customerId = Number(prompt("Nhập ID khách hàng: ") || 0);
    const vehicleId = Number(prompt("Nhập ID xe muốn thuê: ") || 0);
    const days = Number(prompt("Nhập số ngày thuê: ") || 0);
    const customer = customers.find((c) => c.id === customerId);
    const vehicle = vehicles.find((v) => v.id === vehicleId && v.isAvailable);
    if (!customer) {
        console.log("Không tìm thấy khách hàng");
        return;
    }
    if (!vehicle) {
        console.log("Xe không khả dụng");
        return;
    }
    vehicle.rent();
    const totalCost = vehicle.calculateRentalCost(days);
    contracts.push({ customerId, vehicleId, days, totalCost });
    console.log(`Tổng chi phí: ${totalCost}`);
}
function returnVehicle() {
    const vehicleId = Number(prompt("Nhập ID xe muốn trả: ") || 0);
    const vehicle = vehicles.find((v) => v.id === vehicleId);
    if (!vehicle) {
        console.log("Không tìm thấy xe");
        return;
    }
    vehicle.returnVehicle();
    console.log("Trả xe thành công");
}
function showAvailableVehicles() {
    const available = vehicles.filter((v) => v.isAvailable);
    if (available.length === 0) {
        console.log("Không có xe nào");
        return;
    }
    console.log("Danh sách xe trống:");
    available.forEach((v) => console.log(`ID: ${v.id}, Loại: ${v.type}, Giá/ngày: ${v.rentalPricePerDay}`));
}
function showCustomerContracts() {
    const customerId = Number(prompt("Nhập ID khách hàng: ") || 0);
    const result = contracts.filter((c) => c.customerId === customerId);
    if (result.length === 0) {
        console.log("Chưa có hợp đồng nào!");
        return;
    }
    console.log("Danh sách hợp đồng:");
    result.forEach((c) => console.log(`Xe ID: ${c.vehicleId}, Ngày: ${c.days}, Tổng: ${c.totalCost}`));
}
function calculateRevenue() {
    const total = contracts.reduce((sum, c) => sum + c.totalCost, 0);
    console.log(`Tổng doanh thu: ${total}`);
}
let run = true;
while (run) {
    showMenu();
    const choice = Number(prompt("Nhập lựa chọn của bạn: ") || 0);
    switch (choice) {
        case 1:
            addCustomer();
            break;
        case 2:
            addVehicle();
            break;
        case 3:
            rentVehicle();
            break;
        case 4:
            returnVehicle();
            break;
        case 5:
            showAvailableVehicles();
            break;
        case 6:
            showCustomerContracts();
            break;
        case 7:
            calculateRevenue();
            break;
        case 11:
            run = false;
            console.log("Thoát chương trình");
            break;
        default:
            console.log("Lựa chọn không hợp lệ");
    }
}
//# sourceMappingURL=bai.js.map