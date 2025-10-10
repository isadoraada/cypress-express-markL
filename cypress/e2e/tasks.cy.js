/// <reference types="cypress" />

describe('tasks', () => {

    context('cadastro', () => {
        it('deve cadastrar uma nova tarefa', ()=> {
            const taskName = 'Estudar'
    
            cy.deleteTaskByName(taskName)
    
            cy.createTask(taskName) 
    
            cy.contains('main div p', taskName).should('be.visible')
        })
    
        it('não deve permitir tarefa duplicada', () => {
            const task = {
                name: 'Estudar Javascript',
                is_done: false
            }
    
            cy.deleteTaskByName(task.name)
    
            cy.createTaskViaAPI(task)
    
            cy.createTask(task.name)
    
            cy.get('.swal2-html-container')
                .should('be.visible')
                .should('have.text', 'Task already exists!')
        }
    
        
        )   
    
        it('validação de campo obrigatório', () => {
            cy.createTask()
    
            cy.isRequired('This is a required field')
        })
    })

    context('atualização', () => {
        it('deve concluir uma tarefa', () => {
            const task = 
            {
                name: 'Pagar contas de consumo',
                is_done: false 
            }

            cy.deleteTaskByName(task.name)
            cy.createTaskViaAPI(task)

            cy.visit('http://localhost:3000')

            cy.contains('p', task.name)
                .parent()
                .find('button[class*=ItemToggle]')
                .click()  
            cy.contains('p', task.name) 
                .should('have.css', 'text-decoration-line', 'line-through')
       }) 
    })

    context('exclusão', () => {
        it('deve excluir uma tarefa', () => {
            const task = {
                name: 'Estudar node.js',
                is_done: false
            }

            cy.deleteTaskByName(task.name)
            cy.createTaskViaAPI(task)

            cy.visit('http://localhost:3000')

            cy.contains('p', task.name)
                .parent()
                .find('button[class*=ItemDelete]')
                .click()

            cy.contains('p', task.name)
                .should('not.exist')
        })
    })
})