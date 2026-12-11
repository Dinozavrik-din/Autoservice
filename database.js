const express = require('express');
const { Client } = require('pg');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors');
const crypto = require('crypto');

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));


const client = new Client({
    host: "localhost",
    user: "Diana",
    port: 5432,
    password: "123456",
    database: "Autoservice"
});

client.connect(err => {
    if (err) {
        console.error('Connection error', err.stack);
    } else {
        console.log('Connected to the database');
    }
});




const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false,
    auth: {
        user: 'dianozavriya@gmail.com',
        pass: 'eosf yaxm vtoo uskp',
    },
});

const cron = require('node-cron');

/*---------------------------------------------------------------Отправка сообщений почта------------------*/

async function getUserByEmail(email) {
    const query = 'SELECT * FROM clients WHERE email = $1';
    const result = await client.query(query, [email]);
    return result.rows[0];
}

async function updateUserPassword(userId, hashedPassword) {
    const query = 'UPDATE clients SET pass = $1 WHERE client_id = $2';
    await client.query(query, [hashedPassword, userId]);
}

app.post('/api/request-password-reset', async (req, res) => {
    const { email } = req.body;

    const user = await getUserByEmail(email);
    if (!user) {
        return res.status(404).json({ message: 'Пользователь не найден.' });
    }

    const newPassword = crypto.randomBytes(8).toString('hex');
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await updateUserPassword(user.client_id, hashedPassword);

    try {
        await transporter.sendMail({
            to: email,
            subject: 'Ваш новый пароль от AutoFather',
            text: `Здравствуйте!\n\n` +
                `Это сообщение от компании AutoFather. \n` +
                `Ваш новый пароль: ${newPassword}\n` +
                `Пожалуйста, скопируйте этот пароль и используйте его для входа в Ваш аккаунт.\n` +
                `Вы также можете изменить пароль в настройках Вашего аккаунта.\n\n` +
                `Если у вас возникли вопросы, вы можете связаться с нами по номеру: +375 (29) 768 33 88\n\n` +
                `С уважением,\n` +
                `Администратор Сергей`,
        });
        res.status(200).json({ message: 'Новый пароль отправлен на ваш email.' });
    } catch (error) {
        console.error('Ошибка при отправке email:', error);
        res.status(500).json({ message: 'Ошибка при отправке email.' });
    }
});

async function getOrdersForTomorrow() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const startOfTomorrow = new Date(tomorrow.setHours(0, 0, 0, 0));
    const endOfTomorrow = new Date(tomorrow.setHours(23, 59, 59, 999));

    console.log('Поиск заказов на:', startOfTomorrow, 'по:', endOfTomorrow);

    const query = `
       SELECT 
    orders.*, 
    clients.email AS client_email 
FROM 
    orders 
LEFT JOIN 
    clients ON orders.client_id = clients.client_id 
WHERE 
    orders.date BETWEEN $1 AND $2
    AND orders.approved = 'no'
    `;
    const result = await client.query(query, [startOfTomorrow, endOfTomorrow]);
    console.log('Найдено заказов:', result.rows.length, 'Детали:', result.rows);
    return result.rows;
}

cron.schedule('0 9,10,11,12,13,14,15,16,17,18,19,20,21 * * *', async () => {
    console.log('Проверка завтрашних заказов');
    const orders = await getOrdersForTomorrow();

    for (const order of orders) {
        const email = order.client_email;
        if (!email) {
            console.error(`Нету почты к заказу ${order.order_id}`);
            continue;
        }

       
        if (order.approved === 'yes' || order.approved === 'callback') {
            console.log(`Заказ ${order.order_id} уже подтверждён или ожидает перезвона, письмо не отправляется`);
            continue;
        }

        const appointmentTime = new Date(order.date).toLocaleString('ru-RU');

        try {
            await transporter.sendMail({
                to: email,
                subject: 'Подтверждение вашей записи',
                html: `
                    <p>Здравствуйте!</p>
                    <p>Напоминаем вам, что ваша запись на ${appointmentTime}. Пожалуйста, подтвердите вашу запись или запросите обратный звонок.</p>
                    <p>
                        <a href="http://localhost:3001/api/confirm-order/${order.order_id}" 
                           style="background-color: #4CAF50; color: white; padding: 10px 15px; text-decoration: none; border-radius: 5px; margin-right: 10px;">
                           Подтвердить
                        </a>
                        <a href="http://localhost:3001/api/call-back/${order.order_id}" 
                           style="background-color: #f44336; color: white; padding: 10px 15px; text-decoration: none; border-radius: 5px;">
                           Перезвонить
                        </a>
                    </p>
                    <p>С уважением,<br>Команда AutoFather</p>
                `,
            });
            console.log(`Отправлено на почту ${email} с заказом ${order.order_id}`);
        } catch (error) {
            console.error(`Ошибка отправки на почту ${email}:`, error);
        }
    }
}, {
    timezone: 'Europe/Minsk'
});

app.get('/api/confirm-order/:id', async (req, res) => {
    const orderId = req.params.id;
    try {
        const query = 'UPDATE orders SET approved = $1 WHERE order_id = $2 RETURNING *';
        const result = await client.query(query, ['yes', orderId]);
        if (result.rows.length === 0) {
            return res.status(404).send('Заказ не найден');
        }
        console.log('Заказ подтверждён:', result.rows[0]);
        res.redirect('/confirmation.html');
    } catch (error) {
        console.error('Error confirming order:', error);
        res.status(500).send('Ошибка');
    }
});

app.get('/api/call-back/:id', async (req, res) => {
    const orderId = req.params.id;
    try {
        const query = 'UPDATE orders SET approved = $1 WHERE order_id = $2 RETURNING *';
        const result = await client.query(query, ['callback', orderId]);
        if (result.rows.length === 0) {
            return res.status(404).send('Заказ не найден');
        }
        console.log('Запрос на перезвон отмечен:', result.rows[0]);
        res.redirect('/callback-confirmation.html');
    } catch (error) {
        console.error('Error requesting callback:', error);
        res.status(500).send('Ошибка');
    }
});

app.put('/orders/:id/confirm', async (req, res) => {
    const { id } = req.params;
    const { approved } = req.body;

    if (!id || isNaN(id) || id === 'undefined') {
        console.error('Некорректный order_id:', id);
        return res.status(400).send('Некорректный ID заказа');
    }

    if (!approved) {
        console.error('Отсутствует approved в теле запроса');
        return res.status(400).send('Отсутствует approved в теле запроса');
    }

    const query = 'UPDATE orders SET approved = $1 WHERE order_id = $2 RETURNING *';
    try {
        const result = await client.query(query, [approved, parseInt(id)]);
        if (result.rows.length === 0) {
            console.warn(`Заказ с order_id ${id} не найден`);
            return res.status(404).send('Заказ не найден');
        }
        console.log('Заказ подтверждён:', result.rows[0]);
        res.json(result.rows[0]);
    } catch (error) {
        console.error('Ошибка выполнения запроса:', error.stack);
        res.status(500).send(`Ошибка при подтверждении заказа: ${error.message}`);
    }
});


function generateRandomPassword(length) {
    const characters = '0123456789';
    let password = '';
    for (let i = 0; i < length; i++) {
        password += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return password;
}


app.use(express.json());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));
//eosfyaxmvtoouskp




const stripe = require('stripe')('sk_test_51RLN6JRAU7NIc4aWv0eViPeCPbGJmyEgDsicOD72JQCciSC2a3keoZVUk2sefYsvIEE0O1NVeOxuSys2jtB5BsPT00Xm3rQ8ns'); 




app.post('/update-payment-status', async (req, res) => {
    const { order_id } = req.body;
    console.log('Запрос на обновление статуса оплаты для order_id:', order_id);

    if (!order_id) {
        return res.status(400).json({ error: 'Отсутствует order_id' });
    }

    try {
        const query = 'UPDATE orders SET payment_status = $1 WHERE order_id = $2 RETURNING *';
        const result = await client.query(query, ['yes', order_id]);
        if (result.rows.length > 0) {
            console.log(`Статус заказа #${order_id} обновлён на 'yes'`, result.rows[0]);
            res.json({ success: true, order: result.rows[0] });
        } else {
            console.error(`Заказ с order_id ${order_id} не найден`);
            res.status(404).json({ error: 'Заказ не найден' });
        }
    } catch (error) {
        console.error('Ошибка обновления payment_status:', error.message);
        res.status(500).json({ error: error.message });
    }
});

app.post('/create-checkout-session', async (req, res) => {
    const { amount, orderId, clientId } = req.body;
    console.log('Получен запрос на создание Checkout Session:', { amount, orderId, clientId });

    if (!amount || !orderId || !clientId) {
        return res.status(400).json({ error: 'Отсутствует amount, orderId или clientId' });
    }

    try {
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [{
                price_data: {
                    currency: 'byn',
                    product_data: {
                        name: `Оплата заказа #${orderId}`,
                    },
                    unit_amount: parseInt(amount),
                },
                quantity: 1,
            }],
            mode: 'payment',
            success_url: `http://localhost:3001/success.html?order_id=${orderId}&client_id=${clientId}`,
            cancel_url: `http://localhost:3001/cancel.html`,
            metadata: { order_id: orderId.toString() },
        });
        console.log('Checkout Session создан:', session.id);

        const query = 'UPDATE orders SET payment_status = $1 WHERE order_id = $2 RETURNING *';
        const result = await client.query(query, ['yes', orderId]);
        if (result.rows.length > 0) {
            console.log(`Статус заказа #${orderId} обновлён на 'yes'`, result.rows[0]);
        } else {
            console.error(`Заказ с order_id ${orderId} не найден`);
        }

        res.json({ sessionId: session.id });
    } catch (error) {
        console.error('Ошибка создания Checkout Session:', error.message);
        res.status(500).json({ error: error.message });
    }
});


//------------------------------------------------------------------------------------------------------Администратор-----------------------------------------------------------------------------------
//-----------------------------------------------------------------------------------Вывод клиентов

app.get('/clients', async (req, res) => {
    const { name, sername } = req.query;
    let query;
    const values = [];

    if (name && sername) {
        query = 'SELECT client_id FROM clients WHERE name = $1 AND sername = $2';
        values.push(name, sername);
    } else {
        query = 'SELECT * FROM clients';
    }

    try {
        const result = await client.query(query, values);
        if (result.rows.length > 0) {
            res.json(result.rows);
        } else {
            res.json([]);
        }
    } catch (error) {
        console.error('Ошибка запроса', error.message);
        res.status(500).send('Ошибка при получении данных');
    }
});



// ------------------------------------------------Добавление нового клиента
app.get('/clients/check-phone', async (req, res) => {
    const { phone } = req.query;

    try {
        const query = 'SELECT * FROM clients WHERE phone = $1';
        const result = await client.query(query, [phone]);

        if (result.rows.length > 0) {
            return res.status(409).send('Пользователь с таким номером телефона уже существует');
        }

        res.sendStatus(200);
    } catch (error) {
        console.error('Ошибка при проверке телефона:', error);
        res.status(500).send('Ошибка при проверке телефона');
    }
});

app.post('/clients', async (req, res) => {
    const { name, sername, phone, email } = req.body;

    if (!name || !sername || !phone || !email) {
        return res.status(400).send('Недостаточно данных для добавления клиента');
    }

    try {
        const password = generateRandomPassword(8);
        const hashedPassword = await bcrypt.hash(password, 10);

        const query = 'INSERT INTO clients (name, sername, phone, email, pass) VALUES ($1, $2, $3, $4, $5) RETURNING *';
        const result = await client.query(query, [name, sername, phone, email, hashedPassword]);

        const mailOptions = {
            from: 'dianozavriya@gmail.com',
            to: email,
            subject: 'Ваш новый пароль от AutoFather',
            text: `Здравствуйте!\n\n` +
                `Это сообщение от компании AutoFather. \n` +
                `Ваш новый пароль: ${password}\n` +
                `Пожалуйста, скопируйте этот пароль и используйте его для входа в Ваш аккаунт.\n` +
                `Вы также можете изменить пароль в настройках Вашего аккаунта.\n\n` +
                `Если у вас возникли вопросы, вы можете связаться с нами по номеру: +375 (29) 768 33 88\n\n` +
                `С уважением,\n` +
                `Администратор Сергей`,
        };

        transporter.sendMail(mailOptions, (error, info) => {
            if (error) {
                console.error('Ошибка при отправке почты', error);
                return res.status(500).send('Ошибка при отправке почты');
            }

            res.json(result.rows[0]);
        });
    } catch (error) {
        console.error('Ошибка запроса', error.message);
        res.status(500).send('Ошибка при добавлении клиента');
    }
});

// ---------------------------------------------------Обновление клиента
/*app.put('/clients/:id', (req, res) => {
    const { id } = req.params;
    const { name, sername, phone, email, pass } = req.body;
    const query = 'UPDATE clients SET name = $1, sername = $2, phone = $3, email = $4, pass = $5 WHERE client_id = $6 RETURNING *';

    client.query(query, [name, sername, phone, email, pass, id], (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при обновлении клиента');
        } else {
            res.json(result.rows[0]);
        }
    });
});*/

// ---------------------------------------------------Удаление клиента
app.delete('/clients/:id', async (req, res) => {
    const { id } = req.params;
    console.log(`Запрос на удаление клиента с id: ${id}`);

    const query = 'DELETE FROM clients WHERE client_id = $1';

    try {
        const result = await client.query(query, [id]);
        if (result.rowCount === 0) {
            console.log('Клиент не найден');
            return res.status(404).send('Клиент не найден');
        }
        console.log('Клиент успешно удален');
        res.sendStatus(204);
    } catch (error) {
        console.error('Ошибка запроса', error.message);
        res.status(500).send('Ошибка при удалении клиента');
    }
});

// ------------------------------------------------------------------------------------Вывод услуг
app.get('/services', (req, res) => {
    const query = `
        SELECT service_id, name AS service_name, description, cost, category AS category_name
        FROM services
        ORDER BY category_name, service_name
    `;

    client.query(query, (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при получении данных');
        } else {
            const servicesByCategory = result.rows.reduce((acc, row) => {
                const { category_name, service_id, service_name, description, cost } = row;
                if (!acc[category_name]) {
                    acc[category_name] = [];
                }
                acc[category_name].push({
                    id: service_id,
                    name: service_name,
                    description,
                    cost,
                });
                return acc;
            }, {});

            const response = Object.entries(servicesByCategory).map(([name, services]) => ({
                name,
                services
            }));
            console.log('Результат запроса:', response);
            res.json(response);
        }
    });
});


// -------------------------------------------------Добавление новой услуги
app.post('/services', async (req, res) => {
    const { name, category, description, cost } = req.body;


    if (!name || !category || !description || !cost) {
        console.error('Недостаточно данных для добавления услуги');
        return res.status(400).send('Недостаточно данных для добавления услуги');
    }

    const query = 'INSERT INTO services (name, category, description, cost) VALUES ($1, $2, $3, $4) RETURNING *';
    try {
        console.log(cost)
        const result = await client.query(query, [name, category, description, cost]);
        res.json(result.rows[0]);
    } catch (error) {
        console.error('Ошибка запроса', error.message);
        return res.status(500).send('Ошибка при добавлении услуги');
    }
});

// -------------------------------------------------Обновление услуги
app.put('/services/:id', (req, res) => {
    const { id } = req.params;
    const { name, category, description, cost } = req.body;

    const query = 'UPDATE services SET name = $1, category = $2, description = $3, cost = $4 WHERE service_id = $5 RETURNING *';

    client.query(query, [name, category, description, cost, id], (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при обновлении услуги');
        } else if (result.rows.length === 0) {
            res.status(404).send('Услуга не найдена');
        } else {
            res.json(result.rows[0]);
        }
    });
});

// --------------------------------------------------Удаление услуги
app.delete('/services/:id', (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM services WHERE service_id = $1';

    client.query(query, [id], (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при удалении услуги');
        } else {
            res.sendStatus(204);
        }
    });
});




// -----------------------------------------Вывод машины с именем и фамилией
app.get('/cars', (req, res) => {
    const query = `
        SELECT cars.*, COALESCE(clients.name, 'Неизвестно') AS name, COALESCE(clients.sername, 'Неизвестно') AS sername 
        FROM cars 
        LEFT JOIN clients ON cars.client_id = clients.client_id
    `;

    client.query(query, (error, result) => {
        if (error) {
            console.error('Query error', error.message);
            res.status(500).send('Error retrieving data');
        } else {
            //console.log('Query result:', result.rows);
            res.json(result.rows);
        }
    });
});



// -----------------------------------------------Добавление новой машины

app.post('/cars', async (req, res) => {
    const { make, model, year, client_id, comment } = req.body;

    console.log('Полученные данные для добавления машины:', req.body);

    if (!make || !model || !year || !client_id) {
        console.error('Недостаточно данных для добавления машины', req.body);
        return res.status(400).send('Недостаточно данных для добавления машины');
    }

    const query = 'INSERT INTO cars (make, model, year, client_id, comment) VALUES ($1, $2, $3, $4, $5) RETURNING *';

    try {
        const result = await client.query(query, [make, model, year, client_id, comment]);
        console.log('Добавленная машина:', result.rows[0]);
        res.json(result.rows[0]);
    } catch (error) {
        console.error('Ошибка запроса:', error.message);
        return res.status(500).send('Ошибка при добавлении машины');
    }
});

// --------------------------------------------------------------------Редактирование машины
app.put('/cars/:id', async (req, res) => {
    const carId = req.params.id;
    const { make, model, year, name, sername, comment } = req.body;

    console.log('Полученные данные:', req.body);

    if (!make || !model || !year || !name || !sername) {
        console.log('Недостаточно данных:', { make, model, year, name, sername });
        return res.status(400).json({ message: 'Недостаточно данных для редактирования машины' });
    }

    try {
        const clientQuery = 'SELECT client_id FROM clients WHERE name = $1 AND sername = $2';
        const clientResult = await client.query(clientQuery, [name, sername]);

        if (clientResult.rowCount === 0) {
            return res.status(404).json({ message: 'Клиент не найден' });
        }

        const clientId = clientResult.rows[0].client_id;

        const query = 'UPDATE cars SET make = $1, model = $2, year = $3, client_id = $4, comment = $5 WHERE car_id = $6 RETURNING *';
        const values = [make, model, year, clientId, comment, carId];

        const result = await client.query(query, values);
        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Машина не найдена' });
        }

        // Получаем информацию о клиенте для возврата
        const updatedCar = result.rows[0];
        const clientInfoQuery = 'SELECT name, sername FROM clients WHERE client_id = $1';
        const clientInfoResult = await client.query(clientInfoQuery, [updatedCar.client_id]);

        updatedCar.name = clientInfoResult.rows[0].name;
        updatedCar.sername = clientInfoResult.rows[0].sername;

        res.json(updatedCar);
    } catch (error) {
        console.error('Ошибка при редактировании машины:', error);
        res.status(500).json({ message: 'Ошибка при редактировании машины' });
    }
});
// --------------------------------------------------Удаление машины
app.delete('/cars/:id', (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM cars WHERE car_id = $1';

    client.query(query, [id], (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при удалении машины');
        } else {
            res.sendStatus(204);
        }
    });
});



//----------------------------------------------------------------------------------Вывод работника
app.get('/workers', (req, res) => {
    const query = 'SELECT * FROM workers';

    client.query(query, (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при получении данных');
        } else {
            // console.log('Результат запроса:', result.rows); 
            res.json(result.rows);
        }
    });
});


// -------------------------------------------------------------------------Добавление нового работника
app.post('/workers', async (req, res) => {
    const { name, sername, position, phone } = req.body;

    if (!name || !sername || !position || !phone) {
        console.error('Недостаточно данных для добавления работника');
        return res.status(400).send('Недостаточно данных для добавления работника');
    }

    const query = 'INSERT INTO workers (name, sername, position, phone) VALUES ($1, $2, $3, $4) RETURNING *';
    try {
        const result = await client.query(query, [name, sername, position, phone]);
        res.json(result.rows[0]);
    } catch (error) {
        console.error('Ошибка запроса:', error.message);
        return res.status(500).send('Ошибка при добавлении работника');
    }
});


// --------------------------------------------------------------------------Обновление работника
app.put('/workers/:id', (req, res) => {
    const { id } = req.params;
    const { name, sername, position, phone } = req.body;
    const query = 'UPDATE workers SET name = $1, sername = $2, position = $3, phone = $4 WHERE worker_id = $5 RETURNING *';

    client.query(query, [name, sername, position, phone, id], (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при обновлении работника');
        } else {
            res.json(result.rows[0]);
        }
    });
});

// -------------------------------------------------------------------------Удаление работника
app.delete('/workers/:id', (req, res) => {
    const { id } = req.params;
    const query = 'DELETE FROM workers WHERE worker_id = $1';

    client.query(query, [id], (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при удалении работника');
        } else {
            res.sendStatus(204);
        }
    });
});

//-------------------------------------------------------------------------Вывод отзывов 
app.get('/reviews', (req, res) => {
    const query = `
        SELECT 
            r.review_id, 
            r.client_id, 
            r.client_name, 
            s.name AS service_name, 
            r.rating, 
            r.comment
        FROM 
            reviews r
        JOIN 
            services s ON r.service_id = s.service_id
        WHERE 
            r.approved = 'yes';  -- Only fetch approved reviews
    `;

    client.query(query, (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при получении данных');
        } else {
            res.json(result.rows);
        }
    });
});

app.get('/admin/reviews', (req, res) => {
    const query = `
        SELECT 
            r.review_id, 
            r.client_id, 
            r.client_name, 
            s.name AS service_name, 
            r.rating, 
            r.comment,
            r.approved
        FROM 
            reviews r
        JOIN 
            services s ON r.service_id = s.service_id;
    `;

    client.query(query, (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при получении данных');
        } else {
            res.json(result.rows);
        }
    });
});

app.put('/reviews/:id/approve', (req, res) => {
    const reviewId = req.params.id;

    const query = 'UPDATE reviews SET approved = $1 WHERE review_id = $2';
    client.query(query, ['yes', reviewId], (error, result) => {
        if (error) {
            console.error('Ошибка при одобрении отзыва', error.message);
            return res.status(500).send('Ошибка при одобрении отзыва');
        }
        if (result.rowCount === 0) {
            return res.status(404).send('Отзыв не найден');
        }
        res.status(200).json({ message: 'Отзыв успешно одобрен', review_id: reviewId });
    });
});

//------------------------------------------------------------------------------------------------Вывод вопросов 
app.get('/questions', (req, res) => {
    const query = 'SELECT * FROM questions';

    client.query(query, (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при получении данных');
        } else {
            //console.log('Результат запроса:', result.rows); 
            res.json(result.rows);
        }
    });
});


// ------------------------------------------------------------------------------------Обновление вопросов 

app.put('/questions/:id', (req, res) => {
    const questionId = req.params.id;
    const { question, answer } = req.body;

    const query = 'UPDATE questions SET question = $1, answer = $2 WHERE question_id = $3';
    const values = [question, answer, questionId];

    client.query(query, values, (error, result) => {
        if (error) {
            console.error('Ошибка при обновлении вопроса:', error.message);
            res.status(500).send('Ошибка при обновлении вопроса');
        } else {
            res.json({ success: true, message: 'Вопрос и ответ успешно обновлены' });
        }
    });
});

// Удаление вопроса
app.delete('/questions/:id', (req, res) => {
    const questionId = req.params.id;

    const query = 'DELETE FROM questions WHERE question_id = $1';
    const values = [questionId];

    client.query(query, values, (error, result) => {
        if (error) {
            console.error('Ошибка при удалении вопроса:', error.message);
            return res.status(500).json({ message: 'Ошибка при удалении вопроса' });
        }

        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Вопрос не найден' });
        }

        res.json({ success: true, message: 'Вопрос успешно удалён' });
    });
});


app.post('/questions/:id/answer', (req, res) => {
    const questionId = req.params.id;
    const { answer } = req.body;

    const query = 'UPDATE questions SET answer = $1 WHERE question_id = $2';
    const values = [answer, questionId];

    client.query(query, values, (error, result) => {
        if (error) {
            console.error('Ошибка при обновлении ответа:', error.message);
            res.status(500).send('Ошибка при сохранении ответа');
        } else {
            res.json({ success: true, message: 'Ответ успешно сохранен' });
        }
    });
});


//------------------------------------------------------------------------------------Вывод заказов
app.get('/orders', (req, res) => {
   
    const query = `
    SELECT
        orders.order_id AS order_id,
        clients.name AS order_name,
        clients.sername AS order_sername,
        clients.phone AS order_phone,
        clients.email AS order_email,  
        cars.make AS car_make,
        cars.model AS car_model,
        cars.year AS car_year,
         orders.comment AS order_comment,
        services.name AS service_name,
        services.category AS service_category,
        services.cost AS service_cost,
        workers.name AS worker_name,
        workers.sername AS worker_sername,
        workers.phone AS worker_phone,
        orders.date AS order_date,
        orders.status AS order_status,
        orders.approved,
        orders.payment_status AS payment_status
       
    FROM
        orders
    LEFT JOIN clients ON orders.client_id = clients.client_id
    LEFT JOIN services ON orders.service_id = services.service_id
    LEFT JOIN workers ON orders.worker_id = workers.worker_id
    LEFT JOIN cars ON orders.car_id = cars.car_id;
    `;

    client.query(query, (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при получении данных');
        } else {

            console.log('Orders fetched:', result.rows);
            res.json(result.rows);
        }
    });
});

// -------------------------------------------------------------------------------------------Изменение статуса заказа
app.put('/orders/:id/status', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    let paymentStatus = null;
    if (status === 'Выполнен') {
        paymentStatus = 'yes';
    } else if (status === 'Отменен') {
        paymentStatus = 'no';
    }

    const query = paymentStatus
        ? 'UPDATE orders SET status = $1, payment_status = $2 WHERE order_id = $3 RETURNING *'
        : 'UPDATE orders SET status = $1 WHERE order_id = $2 RETURNING *';

    const values = paymentStatus ? [status, paymentStatus, id] : [status, id];

    client.query(query, values, (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            return res.status(500).send('Ошибка при изменении статуса заказа');
        }
        res.json(result.rows[0]);
    });
});

// -------------------------------------------------------------------------------------------Изменение даты заказа
async function getClientEmailById(clientId) {
    const query = 'SELECT email FROM clients WHERE client_id = $1';
    const result = await client.query(query, [clientId]);
    return result.rows[0] ? result.rows[0].email : null;
}
app.put('/orders/:id/date', async (req, res) => {
    const { id } = req.params;
    const { order_date } = req.body;

    const query = 'UPDATE orders SET date = $1 WHERE order_id = $2 RETURNING *';
    try {
        const result = await client.query(query, [order_date, id]);
        const order = result.rows[0];

        if (order) {

            const clientEmail = await getClientEmailById(order.client_id);

            if (clientEmail) {
                await sendEmailNotification(order, clientEmail);
            } else {
                console.error('Email клиента не найден.');
            }

            res.json(order);
        } else {
            res.status(404).send('Заказ не найден');
        }
    } catch (error) {
        console.error('Ошибка запроса', error.message);
        res.status(500).send('Ошибка при изменении даты заказа');
    }
});
async function sendEmailNotification(order, clientEmail) {
    console.log('Order details:', order);

    if (!clientEmail || typeof clientEmail !== 'string') {
        console.error('Ошибка: Email получателя не указан или не является строкой.');
        return;
    }

    const mailOptions = {
        from: 'dianozavriya@gmail.com',
        to: clientEmail.trim(),
        subject: 'Изменение даты вашего заказа',
        text: `Здравствуйте!\n\n` +
            `Это сообщение от компании AutoFather. \n` +
            `Дата вашего заказа была изменена на: ${new Date(order.date).toLocaleString('ru-RU')}\n\n` +
            `Если у вас возникли вопросы, вы можете связаться с нами по номеру: +375 (29) 768 33 88\n\n` +
            `С уважением,\n` +
            `Администратор Сергей`,

    };

    try {
        await transporter.sendMail(mailOptions);
        console.log('Email sent to:', clientEmail);
    } catch (error) {
        console.error('Ошибка при отправке почты:', error);
    }
}


// ---------------------------------------------------------------------------------------------Назначение работника
app.put('/orders/:id/assign', (req, res) => {
    const { id } = req.params;
    const { worker_id } = req.body;


    const query = `
        UPDATE orders 
        SET worker_id = $1 
        WHERE order_id = $2 
        RETURNING *, 
            (SELECT name FROM workers WHERE worker_id = $1) AS worker_name, 
            (SELECT sername FROM workers WHERE worker_id = $1) AS worker_sername,
            (SELECT phone FROM workers WHERE worker_id = $1) AS worker_phone;
    `;

    client.query(query, [worker_id, id], (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            return res.status(500).send('Ошибка при назначении работника');
        }


        if (result.rows.length === 0) {
            return res.status(404).send('Заказ не найден');
        }


        res.json(result.rows[0]);
    });
});
//-----------------------------------------------------------------------------------------------------Клиент----------------------------------------------------------------------------------


//-------------------------------------------------------------------------------------Вывод машины клиент
app.get('/cars/:clientId', async (req, res) => {
    const clientId = req.params.clientId;
    //console.log('Запрос на машины для clientId:', clientId); 

    const query = 'SELECT  car_id, make, model, year FROM cars WHERE client_id = $1';
    try {
        const result = await client.query(query, [clientId]);
        // console.log('Результат запроса на машины:', result.rows);
        res.json(result.rows);
    } catch (error) {
        console.error('Ошибка при загрузке машин:', error);
        res.status(500).json({ message: 'Ошибка при загрузке машин.' });
    }
});


app.get('/car-details/:id', async (req, res) => {
    const carId = req.params.id;
    console.log('Fetching details for car ID:', carId);

    const query = 'SELECT * FROM cars WHERE car_id = $1';
    try {
        const result = await client.query(query, [carId]);
        console.log('Query result:', result.rows);

        if (result.rows.length > 0) {
            res.json(result.rows[0]);
        } else {
            res.status(404).json({ success: false, message: 'Машина не найдена.' });
        }
    } catch (error) {
        console.error('Ошибка при получении данных машины:', error);
        res.status(500).json({ success: false, message: 'Ошибка сервера.' });
    }
});
//-----------------------------------------------------------------------------Редактирование машины
app.post('/update-car/:carId', async (req, res) => {
    const carId = req.params.carId;
    const { make, model, year } = req.body;

    console.log('Полученные данные:', { make, model, year, carId });

    try {
        const result = await client.query('UPDATE cars SET make = $1, model = $2, year = $3 WHERE car_id = $4', [make, model, year, carId]);
        console.log('Результат запроса:', result);

        if (result.rowCount > 0) {
            res.json({ success: true, message: 'Информация о машине успешно обновлена.' });
        } else {
            res.json({ success: false, message: 'Машина не найдена.' });
        }
    } catch (error) {
        console.error('Ошибка при обновлении машины:', error.message);
        res.status(500).json({ success: false, message: 'Ошибка при обновлении машины.' });
    }
});

//-------------------------------------------------------------------------- Добавление новой машины
app.post('/add-car', async (req, res) => {
    const { client_id, make, model, year } = req.body;

    const query = `
        INSERT INTO cars (client_id, make, model, year)
        VALUES ($1, $2, $3, $4) RETURNING car_id
    `;
    const values = [client_id, make, model, year];

    try {
        const result = await client.query(query, values);
        res.json({ success: true, message: 'Машина успешно добавлена.', car_id: result.rows[0].car_id });
    } catch (error) {
        console.error('Ошибка при добавлении машины:', error.message);
        res.status(500).json({ success: false, message: 'Ошибка при добавлении машины.' });
    }
});

app.delete('/delete-car/:id', async (req, res) => {
    const carId = req.params.id;

    if (!carId) {
        console.error('ID машины не указан.');
        return res.status(400).json({ success: false, message: 'ID машины не указан.' });
    }

    console.log(`Запрос на удаление машины с ID: ${carId}`); // For debugging

    const query = `
    DELETE FROM cars
    WHERE car_id = $1;
    `;

    try {
        const result = await client.query(query, [carId]); // Use the imported database client

        console.log(`Результат запроса на удаление: ${result.rowCount} строк(и) затронуто.`);
        if (result.rowCount > 0) {
            res.json({ success: true, message: 'Машина успешно удалена.' });
        } else {
            res.status(404).json({ success: false, message: 'Не удалось удалить машину. Возможно, она не существует.' });
        }
    } catch (error) {
        console.error('Ошибка при удалении машины:', error);
        res.status(500).json({ success: false, message: 'Произошла ошибка. Попробуйте позже.' });
    }
});
//----------------------------------------------------------------------------Вывод вопросов на сайт
app.get('/questions', (req, res) => {
    const query = "SELECT * FROM questions WHERE answer IS NOT NULL AND answer <> ''";

    client.query(query, (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при получении данных');
        } else {
            res.json(result.rows);
        }
    });
});

//------------------------------------------------------------------------------------Отправка вопроса с сайта
app.post('/questions', (req, res) => {
    const { question, client_id } = req.body;

    if (!question || !client_id) {
        return res.status(400).json({ error: 'Вопрос и client_id обязательны.' });
    }

    const query = 'INSERT INTO questions (question, client_id) VALUES ($1, $2) RETURNING *';

    client.query(query, [question, client_id], (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            return res.status(500).send('Ошибка при добавлении вопроса');
        }

        res.status(201).json(result.rows[0]);
    });
});


// ------------------------------------------------------------------------Вывод заказов
app.get('/orders/:clientId', (req, res) => {
    const clientId = req.params.clientId;

    const query = `
    SELECT
        orders.order_id AS order_id,
        services.name AS service_name,
        orders.date AS order_date,
        services.cost AS service_cost,
        orders.status AS order_status,
        orders.payment_status AS payment_status
    FROM
        orders
    JOIN
        clients ON orders.client_id = clients.client_id
    JOIN
        services ON orders.service_id = services.service_id
    WHERE
        clients.client_id = $1;
    `;

    client.query(query, [clientId], (error, result) => {
        if (error) {
            console.error('Ошибка запроса', error.message);
            res.status(500).send('Ошибка при получении данных');
        } else {
            res.json(result.rows);
        }
    });
});

//------------------------------------------------------------Отзыв клиента отправка
app.post('/reviews', async (req, res) => {
    const { client_id, client_name, service_id, rating, comment } = req.body;

    // Проверка на наличие обязательных полей
    if (!client_id || !client_name || !service_id || !rating || !comment) {
        return res.status(400).json({ error: 'Все поля обязательны для заполнения.' });
    }

    try {
        const query = `
            INSERT INTO reviews (client_id, client_name, service_id, rating, comment)
            VALUES ($1, $2, $3, $4, $5) RETURNING *
        `;
        const result = await client.query(query, [client_id, client_name, service_id, rating, comment]);
        res.status(201).json(result.rows[0]);
    } catch (error) {
        console.error('Ошибка при добавлении отзыва:', error);
        res.status(500).json({ error: 'Ошибка при добавлении отзыва.' });
    }
});

app.get('/service/:orderId', async (req, res) => {
    const orderId = req.params.orderId;

    const query = `
    SELECT
        services.service_id,
        services.name AS service_name,
        services.cost AS service_cost
    FROM
        orders
    JOIN
        services ON orders.service_id = services.service_id
    WHERE
        orders.order_id = $1;
    `;

    try {
        const result = await client.query(query, [orderId]);
        if (result.rows.length > 0) {
            res.json(result.rows[0]); // Return the service details
        } else {
            res.status(404).json({ message: 'Услуга не найдена.' });
        }
    } catch (error) {
        console.error('Ошибка запроса', error.message);
        res.status(500).send('Ошибка при получении данных');
    }
});

//-----------------------------------------------------------------------------Удаление заказа
/*app.delete('/orders/:id', async (req, res) => {
    const { id } = req.params;
    console.log(`Запрос на удаление заказа с id: ${id}`);
    
    const query = 'DELETE FROM orders WHERE order_id = $1';

    try {
        const result = await client.query(query, [id]);
        console.log(`Результат запроса: ${JSON.stringify(result)}`); 
        if (result.rowCount === 0) {
            console.log('Заказ не найден');
            return res.status(404).send('Заказ не найден');
        }
        console.log('Заказ успешно удален');
        res.sendStatus(204);
    } catch (error) {
        console.error('Ошибка запроса', error.message);
        res.status(500).send('Ошибка при удалении заказа');
    }
});*/

// --------------------------------------------------------------------------Вывод отзывов
app.get('/reviews/:clientId', async (req, res) => {
    const clientId = req.params.clientId;

    if (!clientId) {
        return res.status(400).send('clientId не указан');
    }

    const query = `
    SELECT
       reviews.review_id,
        reviews.client_id,
       
        reviews.service_id,
        reviews.rating,
        reviews.comment,
        services.name AS service_name
    FROM
        reviews
    JOIN
        services ON reviews.service_id = services.service_id
    WHERE
        reviews.client_id = $1;
    `;

    try {
        //console.log('Запрос на получение отзывов для clientId:', clientId);
        const result = await client.query(query, [clientId]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Отзывы не найдены' });
        }

        res.json(result.rows);
    } catch (error) {
        console.error('Ошибка при получении отзывов:', error.message);
        res.status(500).json({ message: 'Ошибка при получении отзывов' });
    }
});

//------------------------------------------------------------------------- Удаление отзыва 
// Обработчик для удаления отзыва
app.delete('/reviews/:reviewId', async (req, res) => {
    const reviewId = req.params.reviewId;

    if (!reviewId) {
        return res.status(400).send('reviewId не указан');
    }

    const query = `
    DELETE FROM reviews
    WHERE review_id = $1
    RETURNING *;
    `;

    try {
        const result = await client.query(query, [reviewId]);

        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Отзыв не найден' });
        }

        res.json({ message: 'Отзыв успешно удалён' });
    } catch (error) {
        console.error('Ошибка при удалении отзыва:', error.message);
        res.status(500).json({ message: 'Ошибка при удалении отзыва' });
    }
});

// --------------------------------------------------------------------Получение вопросов 
app.get('/questions/:clientId', async (req, res) => {
    const clientId = req.params.clientId;

    if (!clientId) {
        return res.status(400).send('clientId не указан');
    }

    const query = `
    SELECT
        questions.client_id,
          questions.question_id,
        questions.question AS text,  
        questions.answer
    FROM
        questions
    WHERE
        questions.client_id = $1;
   `;

    try {
        const result = await client.query(query, [clientId]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Вопросы не найдены' });
        }

        res.json(result.rows);
    } catch (error) {
        console.error('Ошибка при получении вопросов:', error.message);
        res.status(500).json({ message: 'Ошибка при получении вопросов' });
    }
});





//----------------------------------------------------------------------------------------------------Регистрация
app.post('/register', async (req, res) => {
    const { name, sername, phone, email, password, confirmPassword } = req.body;

    const nameRegex = /^[А-ЯЁ][а-яё]+$/;
    if (!nameRegex.test(name) || !nameRegex.test(sername)) {
        return res.status(400).json({ success: false, message: 'Имя и фамилия должны начинаться с большой буквы и содержать только русские буквы.' });
    }

    const phoneRegex = /^\+375\d{9}$/;
    if (!phoneRegex.test(phone)) {
        return res.status(400).json({ success: false, message: 'Телефон должен начинаться с +375 и содержать 13 цифр.' });
    }

    const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ success: false, message: 'Некорректный формат почты. Пример: d@gmail.com' });
    }

    if (password.length < 8) {
        return res.status(400).json({ success: false, message: 'Пароль должен содержать не менее 8 символов.' });
    }

    if (password !== confirmPassword) {
        return res.status(400).json({ success: false, message: 'Пароли не совпадают.' });
    }

    try {
        const checkQuery = 'SELECT * FROM clients WHERE phone = $1';
        const existingUser = await client.query(checkQuery, [phone]);

        if (existingUser.rows.length > 0) {
            const user = existingUser.rows[0];


            if (user.pass === null) {
                const hashedPassword = await bcrypt.hash(password, 10);
                const updateQuery = `
                    UPDATE clients 
                    SET name = $1, sername = $2, email = $3, pass = $4 
                    WHERE client_id = $5
                `;
                await client.query(updateQuery, [name, sername, email, hashedPassword, user.client_id]);
                return res.json({ success: true, message: 'Регистрация успешна! Пароль обновлён.', client_id: user.client_id });
            } else {
                return res.status(400).json({ success: false, message: 'Пользователь с таким номером телефона уже существует.' });
            }
        }


        const hashedPassword = await bcrypt.hash(password, 10);
        const insertQuery = `
            INSERT INTO clients (name, sername, phone, email, pass)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING client_id;
        `;

        const result = await client.query(insertQuery, [name, sername, phone, email, hashedPassword]);
        res.json({ success: true, message: 'Регистрация успешна!', client_id: result.rows[0].client_id });
    } catch (error) {
        console.error('Ошибка регистрации:', error.message);
        res.status(500).json({ success: false, message: 'Ошибка регистрации: ' + error.message });
    }
});

// --------------------------------------------------------------------------------------------------------Авторизация
app.post('/login', async (req, res) => {
    const { logphone, logpassword } = req.body;

    console.log('Полученные данные:', { logphone, logpassword });

    try {
        // Проверяем, является ли пользователь клиентом
        const clientResult = await client.query('SELECT * FROM clients WHERE phone = $1', [logphone]);

        if (clientResult.rows.length > 0) {
            const clientData = clientResult.rows[0];
            console.log('Проверяем пароль для клиента:', clientData.phone);

            // Проверка пароля для клиента
            const isPasswordValid = await bcrypt.compare(logpassword, clientData.pass);
            if (!isPasswordValid) {
                return res.status(401).json({ success: false, message: 'Неверный пароль. Попробуйте еще раз.' });
            }

            return res.json({ success: true, client_id: clientData.client_id, isAdmin: false });
        }

        // Проверяем, является ли пользователь администратором
        const workerResult = await client.query('SELECT * FROM workers WHERE phone = $1', [logphone]);

        if (workerResult.rows.length > 0) {
            const workerData = workerResult.rows[0];
            console.log('Проверяем пароль для администратора:', workerData.phone);


            const isPasswordValid = await bcrypt.compare(logpassword, workerData.password);
            if (!isPasswordValid) {
                return res.status(401).json({ success: false, message: 'Неверный пароль. Попробуйте еще раз.' });
            }


            const isAdmin = workerData.position === 'Администратор';

            return res.json({ success: true, worker_id: workerData.worker_id, isAdmin });
        }

        return res.status(400).json({ success: false, message: 'Пользователь не найден. Проверьте номер телефона.' });
    } catch (error) {
        console.error('Ошибка при авторизации:', error);
        res.status(500).json({ success: false, message: 'Ошибка сервера. Попробуйте позже.' });
    }
});


/*---------------------------------------------------------------Отправка сообщений почта------------------*/

async function getUserByEmail(email) {
    const query = 'SELECT * FROM clients WHERE email = $1';
    const result = await client.query(query, [email]);
    return result.rows[0];
}


async function updateUserPassword(userId, hashedPassword) {
    const query = 'UPDATE clients SET pass = $1 WHERE client_id = $2';
    await client.query(query, [hashedPassword, userId]);
}


app.post('/api/request-password-reset', async (req, res) => {
    const { email } = req.body;

    const user = await getUserByEmail(email);
    if (!user) {
        return res.status(404).json({ message: 'Пользователь не найден.' });
    }

    const newPassword = crypto.randomBytes(8).toString('hex');
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await updateUserPassword(user.client_id, hashedPassword);


    try {
        await transporter.sendMail({
            to: email,
            subject: 'Ваш новый пароль',
            text: `Ваш новый пароль: ${newPassword}`,
        });
        res.status(200).json({ message: 'Новый пароль отправлен на ваш email.' });
    } catch (error) {
        console.error('Ошибка при отправке email:', error);
        res.status(500).json({ message: 'Ошибка при отправке email.' });
    }
});


//--------------------------------------------------------------------------------Передача id в профиль
app.get('/profile', async (req, res) => {
    const clientId = req.query.client_id;
    console.log('Запрос на профиль клиента с ID:', clientId);

    if (!clientId || isNaN(clientId)) {
        return res.status(400).json({ message: 'Некорректный ID клиента.' });
    }

    const query = 'SELECT name, sername, phone, email FROM clients WHERE client_id = $1';
    try {
        const result = await client.query(query, [clientId]);

        console.log('Результат запроса на профиль:', result.rows);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Пользователь не найден' });
        }
        res.json(result.rows[0]);
    } catch (error) {
        console.error('Ошибка при загрузке профиля:', error);
        res.status(500).json({ message: 'Ошибка при загрузке профиля.' });
    }
});


// ----------------------------------------------------------------------------------------Обновление профиля
app.use((req, res, next) => {
    console.log(`Получен ${req.method} запрос на ${req.url}`);
    next();
});

app.post('/update-profile/:id', async (req, res) => {
    const clientId = req.params.id;
    const { name, sername, phone, email, newPassword } = req.body;

    console.log('Получен запрос на обновление профиля:', req.body);

    try {

        let updateQuery = 'UPDATE clients SET name = $1, sername = $2, phone = $3, email = $4';
        const values = [name, sername, phone, email];


        if (newPassword) {
            const hashedPassword = await bcrypt.hash(newPassword, 10);
            updateQuery += ', pass = $5';
            values.push(hashedPassword);
        }


        updateQuery += ' WHERE client_id = $' + (values.length + 1);
        values.push(clientId);


        await client.query(updateQuery, values);


        res.json({ success: true, message: 'Информация успешно обновлена.' });
    } catch (error) {
        console.error('Ошибка при обновлении профиля:', error);
        res.status(500).json({ success: false, message: 'Ошибка при обновлении профиля.' });
    }
});


//------------------------------------------------------------------------------Удаление профиля
app.delete('/delete-profile/:id', async (req, res) => {
    const clientId = req.params.id;

    try {
        const query = 'DELETE FROM clients WHERE client_id = $1 RETURNING *';
        const result = await client.query(query, [clientId]);

        if (result.rowCount === 0) {
            return res.status(404).json({ message: 'Пользователь не найден' });
        }

        res.json({ success: true, message: 'Профиль успешно удалён.' });
    } catch (error) {
        console.error('Ошибка при удалении профиля:', error);
        res.status(500).json({ success: false, message: 'Ошибка при удалении профиля.' });
    }
});


/////////////////////////////////////////////////////////////////////////ЗАПИСЬ///////////////////////////////////////


// ----------------------------Проверка свободных окошек

app.get('/check-availability', async (req, res) => {
    const { date, time } = req.query;

    if (!date || !time) {
        return res.status(400).json({ success: false, message: 'Дата и время обязательны.' });
    }

    try {
      
        const startTime = `${date} ${time}:00`;
        const endTime = `${date} ${time}:59`;

        const result = await client.query(
            'SELECT COUNT(*) FROM orders WHERE date >= $1::timestamp AND date <= $2::timestamp',
            [startTime, endTime]
        );
        const orderCount = parseInt(result.rows[0].count);

        console.log(`Проверка доступности: ${startTime} - ${endTime}, заказов: ${orderCount}`);

        res.status(200).json({ success: true, available: orderCount < 5, orderCount });
    } catch (error) {
        console.error('Ошибка при проверке доступности:', error.message);
        res.status(500).json({ success: false, message: 'Ошибка при проверке доступности.' });
    }
});



// -----------------------------------------------Оформление заказа для незарегистрированного пользователя------------------------
app.post('/register-order', async (req, res) => {
    const { service_id, make, model, year, name, sername, phone, email, date, comment } = req.body;

    console.log('Полученные данные:', req.body);


    if (!service_id || !make || !model || !year || !name || !sername || !phone || !email || !date) {
        return res.status(400).json({ success: false, message: 'Все поля обязательны.' });
    }


    const nameRegex = /^[А-ЯЁ][а-яё]+$/;
    if (!nameRegex.test(name) || !nameRegex.test(sername)) {
        return res.status(400).json({ success: false, message: 'Имя и фамилия должны начинаться с большой буквы и содержать только русские буквы.' });
    }


    const phoneRegex = /^\+375\d{9}$/;
    if (!phoneRegex.test(phone)) {
        return res.status(400).json({ success: false, message: 'Телефон должен начинаться с +375 и содержать 13 цифр.' });
    }


    const emailRegex = /^\S+@\S+\.\S+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({ success: false, message: 'Некорректный формат почты.' });
    }


    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        return res.status(400).json({ success: false, message: 'Дата не может быть раньше сегодняшнего дня.' });
    }

    try {
        const clientCheckResult = await client.query(
            'SELECT client_id FROM clients WHERE email = $1',
            [email]
        );

        let clientId;

        if (clientCheckResult.rows.length > 0) {

            clientId = clientCheckResult.rows[0].client_id;
        } else {

            const clientResult = await client.query(
                'INSERT INTO clients (name, sername, phone, email) VALUES ($1, $2, $3, $4) RETURNING client_id',
                [name, sername, phone, email]
            );
            clientId = clientResult.rows[0].client_id;
        }


        const carResult = await client.query(
            'INSERT INTO cars (make, model, year, client_id) VALUES ($1, $2, $3, $4) RETURNING car_id',
            [make, model, year, clientId]
        );
        const carId = carResult.rows[0].car_id;


        await client.query(
            'INSERT INTO orders (service_id, client_id, car_id, worker_id, date, status, comment) VALUES ($1, $2, $3, $4, $5, $6, $7)',
            [service_id, clientId, carId, null, date, 'Оформлен', comment]
        );

        res.status(201).json({ success: true, message: 'Заказ успешно создан.' });
    } catch (error) {
        console.error('Ошибка при создании заказа:', error.message);
        res.status(500).json({ success: false, message: 'Ошибка при создании заказа.' });
    }
});

// -----------------------------------------------Оформление заказа для зарегистрированного пользователя------------------------
app.post('/register-order-registered', async (req, res) => {
    const { client_id, service_id, date, comment } = req.body;

    console.log('Полученные данные для зарегистрированного пользователя:', req.body);


    if (!client_id || !service_id || !date) {
        return res.status(400).json({ success: false, message: 'client_id, service_id и date обязательны.' });
    }

    const selectedDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
        return res.status(400).json({ success: false, message: 'Дата не может быть раньше сегодняшнего дня.' });
    }

    try {
        let carId;
        const carCheckResult = await client.query(
            'SELECT car_id FROM cars WHERE client_id = $1',
            [client_id]
        );

        if (carCheckResult.rows.length > 0) {
            carId = carCheckResult.rows[0].car_id;
        } else {
            return res.status(400).json({ success: false, message: 'У клиента нет зарегистрированных автомобилей.' });
        }

        await client.query(
            'INSERT INTO orders (service_id, client_id, car_id, date, status, comment) VALUES ($1, $2, $3, $4, $5, $6)',
            [service_id, client_id, carId, date, 'Оформлен', comment]
        );

        res.status(201).json({ success: true, message: 'Заказ успешно создан.' });
    } catch (error) {
        console.error('Ошибка при создании заказа:', error.message);
        res.status(500).json({ success: false, message: 'Ошибка при создании заказа.' });
    }
});



app.use((req, res, next) => {
    console.log(`Получен ${req.method} запрос на ${req.url}`);
    next();
});

// Обработчик ошибок
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Что-то пошло не так!' });
});


app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
});