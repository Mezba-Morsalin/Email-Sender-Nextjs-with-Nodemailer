"use client";

import {
  Button,
  Description,
  FieldError,
  FieldGroup,
  Fieldset,
  Form,
  Input,
  Label,
  TextField,
} from "@heroui/react";
import toast, { Toaster } from "react-hot-toast";
import { authClient } from "../lib/auth-client";

export default function SignupForm() {
  const onSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);
    const user = {};

    formData.forEach((value, key) => {
      user[key] = value.toString();
    });

    console.log(user);

    try {
        const {data, error} = await authClient.signUp.email({
            name : user.name,
            email : user.email,
            password : user.password
        });

        if (error) {
            toast.error("???????")
        }

        if (data) {
            toast.success("Form submitted successfully!");
        }
        
    } catch (error) {
        toast.error("Something Went Wrong")
    }
  };

  return (
    <div className="w-full max-w-md">
      <Form className="w-full" onSubmit={onSubmit}>
        <Fieldset>
          <Fieldset.Legend>Profile Settings</Fieldset.Legend>

          <Description>
            Update your profile information.
          </Description>

          <FieldGroup>
            <TextField
              isRequired
              name="name"
              validate={(value) => {
                if (value.length < 3) {
                  return "Name must be at least 3 characters";
                }

                return null;
              }}
            >
              <Label>Name</Label>
              <Input placeholder="John Doe" />
              <FieldError />
            </TextField>

            <TextField
              isRequired
              name="email"
              type="email"
            >
              <Label>Email</Label>
              <Input placeholder="john@example.com" />
              <FieldError />
            </TextField>

            <TextField
              isRequired
              name="password"
              validate={(value) => {
                if (value.length < 8) {
                  return "Password must be at least 8 characters";
                }

                return null;
              }}
            >
              <Label>Password</Label>
              <Input
                id="input-type-password"
                type="password"
                placeholder="••••••••"
              />
              <FieldError />
            </TextField>
          </FieldGroup>

          <Fieldset.Actions>
            <Button color="primary" type="submit">
              Save Changes
            </Button>

            <Button type="reset" variant="flat">
              Cancel
            </Button>
          </Fieldset.Actions>
        </Fieldset>
      </Form>

      <Toaster position="top-right" />
    </div>
  );
}