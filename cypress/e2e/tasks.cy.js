/// <reference types="cypress" />

describe('tasks', () => {
    it('deve cadastrar uma nova tarefa', ()=> {
        cy.request({
            url: 'http://localhost:3333/helper/tasks',
            method: 'DELETE',
            body: {
                name: 'Estudar'
            }
        }).then((response => {
            expect(response.status).to.eq(204)
        }))

        cy.visit('http://localhost:3000')

        cy.get('input[placeholder="Add a new Task"]').type('Estudar')
        cy.contains('button', 'Create').click()

        cy.contains('main div p', 'Estudar').should('be.visible')
    })

    it('não deve permitir tarefa duplicada', () => {
        cy.request({
            url: 'http://localhost:3333/tasks',
            method: 'POST',
            body: {
                name: 'Estudar Javascript',
                is_done: false
            }
        }).then(response => {
                expect(response.status).to.eq(201)
            })
        cy.visit('http://localhost:3000')

        cy.get('input[placeholder="Add a new Task"]').type('Estudar')
        cy.contains('button', 'Create').click()

        cy.get('.swal2-html-container').should('be.visible').should('have.text', 'Task already exists!')
        })
    })