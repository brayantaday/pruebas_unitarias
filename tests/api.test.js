const request = require('supertest');
const app = require('../src/app');

// Testing get all users
describe("GET /users", () => {
  it('responde con json y contiene una lista de usuarios', done => {
    request(app)
      .get('/users')
      .set('Accept', 'application/json')
      .expect('Content-Type', /json/)
      .expect(200, done);
  });
});

// Casos de prueba para id
describe("GET /users/:id", () => {
  it("Respuesta cuando llamo por id", (done) => {
    request(app)
      .get('/users/1')
      .set('Accept', 'application/json')
      .expect('Content-Type', /json/)
      .expect(200, done);
  });

  it("Respuesta cuando llamo por id y no funciona", (done) => {
    request(app)
      .get('/users/999')
      .set('Accept', 'application/json')
      .expect('Content-Type', /json/)
      .expect(404, done);
  });
});

// Caso de prueba para la ruta de creación de un nuevo usuario
describe("POST /users", () => {
  it('TEST 05 usuario creado', done => {
    const data = {
      name: 'admin',
      email: 'admin@test.com'
    };
    request(app)
      .post('/users')
      .send(data)
      .set("Accept", "application/json")
      .expect("Content-Type", /json/)
      .expect(201)
      .end((err) => {
        if (err) return done(err);
        done();
      });
  });

  it('TEST 06 usuario no creado', done => {
    const data = {};
    request(app)
      .post('/users')
      .send(data)
      .set("Accept", "application/json")
      .expect("Content-Type", /json/)
      .expect(400)
      .end((err) => {
        if (err) return done(err);
        done();
      });
  });
});