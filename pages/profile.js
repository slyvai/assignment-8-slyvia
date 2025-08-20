'use client'
import {Typography, Card, Avatar, Divider, Button, Space} from 'antd'
import Link from 'next/link'

export default function Profile() {
    return (
        <>
        <div>
            <Card style={{textAlign: 'center'}}>
                <Avatar style={{width: 100, height: 100, fontSize: 20, backgroundColor: 'blue'}}>S</Avatar>
            <Typography.Title>Slyvia</Typography.Title>
            <Typography.Paragraph>Computer Science student with interest in web development.</Typography.Paragraph>
            <Typography.Text type='secondary'>Computer Science Student</Typography.Text>
            <Divider />
            <Button type='primary'>Edit</Button>
            <Button danger>Delete</Button>
            <Button ghost>Cancel</Button>
            <Button disabled>Disabled</Button>

            <Typography.Title level={3}>About Me</Typography.Title>
            <Typography.Paragraph>I like to coding about web development, outside from coding i like to drawing.</Typography.Paragraph>

            <Divider />
            <Space direction='vertical'>
               <Typography.Text copyable>Udin@gmail.com</Typography.Text>
               <Typography.Text editable>"i like chesseburger nom nom nom"</Typography.Text>
            </Space>
            <Divider />
            <Link href='./'> <Button type='primary'>Back</Button></Link>
            </Card>
           
        </div>
        </>
    )
}