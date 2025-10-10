Cypress.Commands.add('createTask', (taskName = '') => {
    cy.visit('/')

    cy.get('input[placeholder="Add a new Task"]').as('inputTask')

    if(taskName !== '') {
        cy.get('@inputTask').type(taskName)
    }

    cy.contains('button', 'Create').click()
})

Cypress.Commands.add('isRequired', (validationText) => {
        cy.get('@inputTask')
        .invoke('prop', 'validationMessage')
        .should((text) => {
            expect(
                validationText
            ).to.eq(text)
        })
})

Cypress.Commands.add('deleteTaskByName', (taskName) => {
    cy.request({
        url: Cypress.env('apiUrl') + '/helper/tasks',
        method: 'DELETE',
        body: {
             name: taskName
        }
        }).then((response => {
            expect(response.status).to.eq(204)
        }
    ))
})

Cypress.Commands.add('createTaskViaAPI', (task) => {
    cy.request({
        url: Cypress.env('apiUrl') + '/tasks',
        method: 'POST',
        body: {
            name: task.name,
            is_done: task.is_done
        }
        }).then(response => {
             expect(response.status).to.eq(201)
        })
})