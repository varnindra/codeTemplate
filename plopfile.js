const path = require('path');

module.exports = function (plop) {
    plop.setHelper('eq', (a, b) => a === b);
    plop.setHelper('open', () => '{{');
    plop.setHelper('close', () => '}}');

    plop.setGenerator('resource', {
        description: 'Generate a new Full Stack Resource (API + UI)',
        prompts: [
            {
                type: 'input',
                name: 'name',
                message: 'Resource Name (e.g., "Product" or "Employee"):',
            },
            {
                type: 'input',
                name: 'fieldsInput',
                message: 'Fields (format: name:type, name:type - supported types: string, number, boolean, date):',
            }
        ],
        actions: function (data) {
            const fields = [];
            if (data.fieldsInput) {
                const rawFields = data.fieldsInput.split(',');
                rawFields.forEach(f => {
                    const [name, type] = f.trim().split(':');
                    if (name && type) {
                        fields.push({ name: name.trim(), type: type.trim().toLowerCase() });
                    }
                });
            }
            data.fields = fields;

            return [
                // API - Entities
                {
                    type: 'add',
                    path: 'api/src/{{dashCase name}}/entities/{{dashCase name}}.entity.ts',
                    templateFile: 'generator/templates/entity.hbs',
                },
                // API - Service
                {
                    type: 'add',
                    path: 'api/src/{{dashCase name}}/{{dashCase name}}.service.ts',
                    templateFile: 'generator/templates/service.hbs',
                },
                // API - Controller
                {
                    type: 'add',
                    path: 'api/src/{{dashCase name}}/{{dashCase name}}.controller.ts',
                    templateFile: 'generator/templates/controller.hbs',
                },
                // API - Module
                {
                    type: 'add',
                    path: 'api/src/{{dashCase name}}/{{dashCase name}}.module.ts',
                    templateFile: 'generator/templates/module.hbs',
                },
                // API - DTOs
                {
                    type: 'add',
                    path: 'api/src/{{dashCase name}}/dto/create-{{dashCase name}}.dto.ts',
                    templateFile: 'generator/templates/create-dto.hbs',
                },
                {
                    type: 'add',
                    path: 'api/src/{{dashCase name}}/dto/update-{{dashCase name}}.dto.ts',
                    templateFile: 'generator/templates/update-dto.hbs',
                },

                // UI - Model
                {
                    type: 'add',
                    path: 'ui/src/app/features/{{dashCase name}}/{{dashCase name}}.model.ts',
                    templateFile: 'generator/templates/ui/model.hbs',
                },
                // UI - Service
                {
                    type: 'add',
                    path: 'ui/src/app/features/{{dashCase name}}/{{dashCase name}}.service.ts',
                    templateFile: 'generator/templates/ui/service.hbs',
                },
                // UI - List Component
                {
                    type: 'add',
                    path: 'ui/src/app/features/{{dashCase name}}/{{dashCase name}}-list.component.ts',
                    templateFile: 'generator/templates/ui/list.component.hbs',
                },
                // UI - Form Component
                {
                    type: 'add',
                    path: 'ui/src/app/features/{{dashCase name}}/{{dashCase name}}-form.component.ts',
                    templateFile: 'generator/templates/ui/form.component.hbs',
                },
            ];
        }
    });
};
