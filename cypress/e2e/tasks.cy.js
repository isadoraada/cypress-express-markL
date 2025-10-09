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
})