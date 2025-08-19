import { useEffect, useState } from 'react';
import styles from './Assistant.module.css';
import { Assistant as GoogleAIAssistant } from "../../assistants/googleai";
import { Assistant as OpenAIAssistant } from "../../assistants/openai";

const assistantMap ={
    googleai: GoogleAIAssistant,
    openai: OpenAIAssistant,
}

export function Assistant({ onAssistantChange}){

    const [value, setValue]=useState("googleai");

    function handleValueChange(event){
        setValue(event.target.value);
    }


    useEffect(()=>{

        const AssistantClass =assistantMap[value]

        if(!AssistantClass){
            throw new Error(`Unknown Assistant: ${value}`)
        }

        onAssistantChange( new AssistantClass())

    },[value]);


    return (


        <div className={styles.Assistant}>
            <span>Assistant:</span>
            <select  defaultValue={value} onChange={handleValueChange}>
                <optgroup label="Google AI">
          <option value="googleai:gemini-2.0-flash">Gemini 1.5 Flash</option>
        
        </optgroup>

        <optgroup label="Open AI">
          <option value="openai:gpt-4o-mini">GPT-4o mini</option>
        </optgroup>
            </select>
        </div>
    );
}