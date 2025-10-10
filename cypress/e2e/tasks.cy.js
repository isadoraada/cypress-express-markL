/// <reference types="cypress" />

describe('tasks', () => {
    let testData;
    before(() => {
        cy.fixture('tasks').then(t => {
            testData = t;
        })
    })

    context('cadastro', () => {
        it('deve cadastrar uma nova tarefa', ()=> {
            const taskName = testData.create.name
    
            cy.deleteTaskByName(taskName)
    
            cy.createTask(taskName) 
    
            cy.contains('main div p', taskName).should('be.visible')
        })
    
        it('não deve permitir tarefa duplicada', () => {
            const task = testData.dup
    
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
            const task = testData.update

            cy.deleteTaskByName(task.name)
            cy.createTaskViaAPI(task)

            cy.visit('/')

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
            const task = testData.delete
            
            cy.deleteTaskByName(task.name)
            cy.createTaskViaAPI(task)

            cy.visit('/')

            cy.contains('p', task.name)
                .parent()
                .find('button[class*=ItemDelete]')
                .click()

            cy.contains('p', task.name)
                .should('not.exist')
        })
    })
})