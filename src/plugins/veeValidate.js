import { all } from '@vee-validate/rules';
import { defineRule, ErrorMessage, Field, Form } from 'vee-validate';

export default {
    install: (app) => {
        app.component('v-form', Form);
        app.component('v-field', Field);
        app.component('v-message', ErrorMessage);

        Object.entries(all).forEach(([name, rule]) => {
            defineRule(name, rule);
        });
    }
};
